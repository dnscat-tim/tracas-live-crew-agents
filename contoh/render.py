import subprocess, math, pathlib
from PIL import Image, ImageDraw, ImageFont
BASE=pathlib.Path(__file__).parent
W,H,FPS=720,1280,24
dur=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(BASE/"narasi.mp3")]))
FB="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def font(p,s): return ImageFont.truetype(p,s)
CREW=[("Pembaca Komentar","saring spam + antre prioritas"),
("Host Satu Suara","baca + tanggapi komentar"),
("Sutradara","pilih scene live"),
("Analis Swarm","12 agen BULL BASE BEAR"),
("Penjaga Suara","meter anti-over anti-bisu"),
("SFX","efek pelan ikut kejadian"),
("Pemotong Klip","tandai momen terbaik"),
("Manajer Jadwal","sesi 07 15 20, off 05")]
GOLD=(242,201,76); CREAM=(245,233,201); DIM=(160,148,110)
def frame(t):
    img=Image.new("RGB",(W,H),(10,10,14)); d=ImageDraw.Draw(img,"RGBA")
    for i in range(40):
        x=(i*173+int(t*20*(i%3+1)))%W; y=(i*311+int(t*14))%H
        d.ellipse([x,y,x+3,y+3],fill=(242,201,76,90))
    d.text((W/2,70),"TRACAS",font=font(FB,64),fill=GOLD,anchor="mm")
    d.text((W/2,135),"LIVE CREW AGENTS",font=font(FB,40),fill=CREAM,anchor="mm")
    d.text((W/2,180),"EDUKASI - BELUM TERBUKTI",font=font(FR,24),fill=DIM,anchor="mm")
    active=int(t/dur*len(CREW))%len(CREW)
    y=235
    for i,(name,desc) in enumerate(CREW):
        on=i==active
        pulse=1+0.02*math.sin(t*6) if on else 1
        x0,x1=60,W-60; h=int(96*pulse)
        d.rounded_rectangle([x0,y,x1,y+h],18,fill=(34,30,16,255) if on else (20,20,27,255),
            outline=GOLD if on else (90,80,50),width=3 if on else 1)
        d.ellipse([x0+22,y+h/2-14,x0+50,y+h/2+14],fill=(48,164,108) if on else (70,70,80))
        d.text((x0+70,y+30),name,font=font(FB,30),fill=GOLD if on else CREAM)
        d.text((x0+70,y+66),desc,font=font(FR,23),fill=DIM)
        if on: d.text((x1-24,y+h/2),"BEKERJA",font=font(FB,22),fill=(48,164,108),anchor="rm")
        y+=108
    # equalizer
    for i in range(24):
        hh=18+abs(math.sin(t*5+i))*46
        x=110+i*21
        d.rounded_rectangle([x,1180-hh,x+12,1180],5,fill=GOLD)
    d.text((W/2,1235),"github.com/dnscat-tim/tracas-live-crew-agents",font=font(FR,22),fill=DIM,anchor="mm")
    return img
proc=subprocess.Popen(["ffmpeg","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-i",str(BASE/"narasi.mp3"),
 "-c:v","libx264","-pix_fmt","yuv420p","-c:a","aac","-af","loudnorm=I=-16:TP=-1.5","-shortest",
 str(BASE/"contoh-tracas-live-crew-agents.mp4")],stdin=subprocess.PIPE,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
n=int(dur*FPS)
for i in range(n):
    proc.stdin.write(frame(i/FPS).tobytes())
proc.stdin.close(); proc.wait()
frame(dur*0.45).save(BASE/"poster-crew.png")
print("durasi",round(dur,1),"frame",n)
