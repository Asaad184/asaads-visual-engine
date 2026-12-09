"""Render the narrated clips and standalone audio from the German scripts."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import re
import subprocess
import sys
import wave
from PIL import Image, ImageColor, ImageDraw, ImageFont
from piper import PiperVoice, SynthesisConfig

root = Path(__file__).resolve().parents[1]
scripts = json.loads((root / 'tools/media-script.json').read_text())
font_path = '/usr/share/fonts/truetype/dejavu/DejaVuSans'
fonts = {size: ImageFont.truetype(font_path + ('-Bold.ttf' if size in (19,42,45) else '.ttf'), size)
         for size in (15,19,24,42,45)}
video_dir = root / 'assets/video'
audio_dir = root / 'assets/audio'
audio_dir.mkdir(exist_ok=True)
fps = 24
width, height = 960, 540
palette = dict(re.findall(r'--([a-z-]+):\s*(#[0-9A-Fa-f]{6});', (root/'style.css').read_text()))
ink, secondary = palette['charcoal'], palette['muted-charcoal']
accent = tuple(round(a*.8+b*.2) for a,b in zip(ImageColor.getrgb(palette['tomato']), ImageColor.getrgb(ink)))

def linebreak(draw, text, font, max_width):
    line = ''
    for word in text.split():
        trial = f'{line} {word}'.strip()
        if line and draw.textlength(trial, font=font) > max_width:
            yield line
            line = word
        else:
            line = trial
    if line:
        yield line

def frame(lesson, index, motion, art):
    image = Image.new('RGB',(width,height),palette['off-white'])
    d = ImageDraw.Draw(image)
    d.rounded_rectangle((24,24,936,516),radius=24,fill=palette['white'],outline=palette['card-border'],width=2)
    d.text((56,56),'DEUTSCH · ASAADS TOOLS',font=fonts[19],fill=accent)
    for i, line in enumerate(linebreak(d,lesson['title'],fonts[42],830)):
        d.text((56,87+i*48),line,font=fonts[42],fill=ink)
    art_mask = Image.new('L',art.size,0)
    ImageDraw.Draw(art_mask).rounded_rectangle((0,0,art.width-1,art.height-1),radius=20,fill=255)
    image.paste(art,(510,173),art_mask)
    title, example, _ = lesson['voice'][index]
    slide = round((1-motion)*10)
    d.text((57+slide,201),f'SCHRITT {index+1}',font=fonts[19],fill=accent)
    for i,line in enumerate(linebreak(d,title,fonts[45],448)):
        d.text((56+slide,234+i*51),line,font=fonts[45],fill=ink)
    for i,line in enumerate(linebreak(d,example,fonts[24],440)):
        d.text((57+slide,343+i*31),line,font=fonts[24],fill=secondary)
    for i,(label,*_) in enumerate(lesson['voice']):
        x = 56+i*213
        box = palette['sage'] if i==index else palette['off-white']
        d.rounded_rectangle((x,447,x+201,488),radius=13,fill=box)
        d.text((x+10,458),label,font=fonts[15],fill=ink if i==index else secondary)
    return image

def timecode(samples, rate):
    ms=round(samples*1000/rate)
    return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}'

def encode_video(path, audio, lesson, art, chapter_lengths, audio_options):
    args = ['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
            '-s',f'{width}x{height}','-r',str(fps),'-i','-','-i',str(audio),
            '-map','0:v:0','-map','1:a:0','-pix_fmt','yuv420p',
            '-c:v','libx264','-preset','veryfast','-threads','2','-crf','24',
            *audio_options,'-movflags','+faststart',str(path)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as encoder:
        for index, frames in enumerate(chapter_lengths):
            still=frame(lesson,index,1,art).tobytes()
            for tick in range(frames):
                motion=min(1,tick/9)
                encoder.stdin.write(still if motion==1 else frame(lesson,index,motion,art).tobytes())
        encoder.stdin.close()
        if encoder.wait() != 0:
            raise RuntimeError(f'Could not encode {path}')

def make_clip(key, lesson, voice):
    art = Image.open(root/f'assets/images/{key}-studio.webp').convert('RGB').resize((390,240))
    name = 'das-oder-dass' if key == 'das' else key
    with TemporaryDirectory() as work:
        wav=Path(work)/'audio.wav'
        with wave.open(str(wav),'wb') as audio:
            rate = voice.config.sample_rate
            audio.setparams((1,2,rate,0,'NONE','not compressed'))
            cues = []
            offset = 0
            for _,_,text in lesson['voice']:
                speech = b''.join(chunk.audio_int16_bytes for chunk in voice.synthesize(
                    text, syn_config=SynthesisConfig(length_scale=1.1)))
                head,tail = round(.27*rate),round(.50*rate)
                frames = round((head+len(speech)//2+tail)*fps/rate)
                duration = round(frames*rate/fps)
                tail = duration-head-len(speech)//2
                audio.writeframes(b'\0\0'*head+speech+b'\0\0'*tail)
                cues.append((offset,head,len(speech)//2,frames,text))
                offset += duration
        frame(lesson,0,1,art).save(video_dir/f'{name}-poster.webp',quality=84)
        vtt='WEBVTT\n\n'
        for start,head,speech,_,text in cues:
            vtt += f'{timecode(start+head,rate)} --> {timecode(start+head+speech,rate)}\n{text}\n\n'
        (video_dir/f'{name}.de.vtt').write_text(vtt,encoding='utf-8')
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(wav),
            '-c:a','libmp3lame','-q:a','5',str(audio_dir/f'{key}.mp3')],check=True)
        encode_video(video_dir/f'{name}.mp4', wav, lesson, art,
                     [frames for _,_,_,frames,_ in cues], ['-c:a','aac','-b:a','72k'])
        print(name, round(offset/rate,1), flush=True)

if __name__ == '__main__':
    voice = PiperVoice.load(sys.argv[1])
    for key, lesson in scripts.items():
        make_clip(key, lesson, voice)
    (root/'lesson-media.js').write_text(
        'const lessonMedia = '+json.dumps(scripts,ensure_ascii=False,indent=2)+';\n', encoding='utf-8')
