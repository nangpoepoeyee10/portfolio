import { ImageResponse } from 'next/og';
export const alt='Nang Poe Poe Yee — Full-Stack Web Developer';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{display:'flex',flexDirection:'column',width:'100%',height:'100%',background:'#0B0F19',padding:'84px',color:'#F8FAFC',border:'1px solid #2A3447',fontFamily:'sans-serif'}}><div style={{fontSize:32,color:'#A78BFA',display:'flex'}}>Poe.</div><div style={{fontSize:72,letterSpacing:-4,marginTop:90,display:'flex'}}>Nang Poe Poe Yee.</div><div style={{fontSize:38,color:'#A78BFA',marginTop:18,display:'flex'}}>Full-Stack Web Developer</div><div style={{fontSize:22,color:'#94A3B8',marginTop:50,display:'flex'}}>Thoughtful interfaces. Reliable systems. Real-world solutions.</div></div>,size);}
