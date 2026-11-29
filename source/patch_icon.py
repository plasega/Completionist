# Go's internal PE linker can omit the section-relative resource RVA addends.
# Repair each icon leaf using its exact payload from our ICO, and verify the bytes.
import sys,struct,pathlib
p=pathlib.Path(sys.argv[1]); b=bytearray(p.read_bytes()); ico=(pathlib.Path(__file__).parent/'web'/'icon.ico').read_bytes()
pe=struct.unpack_from('<I',b,60)[0]; n=struct.unpack_from('<H',b,pe+6)[0]; table=pe+24+struct.unpack_from('<H',b,pe+20)[0]
for i in range(n):
 s=table+i*40
 if b[s:s+8].rstrip(b'\0')==b'.rsrc':
  _,va,sz,fo=struct.unpack_from('<IIII',b,s+8);break
else:raise RuntimeError('No resources')
r=bytes(b[fo:fo+sz]);count=struct.unpack_from('<H',ico,4)[0]; group=ico[:6]; payloads={}
for i in range(count):
 w,h,c,res,planes,bits,length,offset=struct.unpack_from('<BBBBHHII',ico,6+i*16);payloads[(3,i+1)]=ico[offset:offset+length];group+=struct.pack('<BBBBHHIH',w,h,c,res,planes,bits,length,i+1)
payloads[(14,1)]=group
def entries(off):
 n,m=struct.unpack_from('<HH',r,off+12);return [struct.unpack_from('<II',r,off+16+8*i) for i in range(n+m)]
for typ,td in entries(0):
 for ident,id in entries(td&0x7fffffff):
  data=payloads[(typ,ident)];off=r.find(data);assert off>=0
  for lang,leaf in entries(id&0x7fffffff):
   assert struct.unpack_from('<I',r,leaf+4)[0]==len(data)
   struct.pack_into('<I',b,fo+leaf,va+off);assert b[fo+off:fo+off+len(data)]==data
p.write_bytes(b)
print('Verified',len(payloads),'icon resource payloads')
