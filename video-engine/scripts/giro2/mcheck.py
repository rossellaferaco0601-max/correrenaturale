import subprocess, numpy as np, sys
M=sys.argv[1]
raw=subprocess.run(['ffmpeg','-v','error','-i',M,'-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,96*54).astype(float)
d=np.abs(np.diff(a,axis=0)).mean(1)
print(len(a),[(i+1,round(float(x),1)) for i,x in enumerate(d) if x>14])
raw=subprocess.run(['ffmpeg','-v','error','-i',M,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.float32)
def db(s): return round(float(20*np.log10(np.sqrt((s**2).mean())+1e-9)),1)
print('start',[db(x[i*960:(i+1)*960]) for i in range(8)])
n=len(x); print('end',[db(x[n-(i+1)*4800:n-i*4800]) for i in range(6)][::-1], round(n/48000,2))
for t in sys.argv[2:]:
    c=int(float(t)*48000); print('giunta',t,[db(x[c+i*960:c+(i+1)*960]) for i in range(-5,5)])
