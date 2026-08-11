import animate from 'tailwindcss-animate';
export default {content:['./index.html','./src/**/*.{ts,tsx}'],theme:{extend:{colors:{atlas:{brown:'#5A3E2B',dark:'#3A2618',moss:'#4C6A4A',leaf:'#8FAF7B',cream:'#F7F3EB',beige:'#E8DCC7',gold:'#C8A96A'}},fontFamily:{display:['Playfair Display','serif'],sans:['Poppins','sans-serif']},boxShadow:{soft:'0 20px 60px rgba(58,38,24,.12)'}}},plugins:[animate]};
