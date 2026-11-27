export default function Home(){
return(<main className="bg-black text-white min-h-screen p-5">
<h1 className="text-3xl font-black">Elevate <span className="text-yellow-400">Digital</span></h1>
<p className="text-gray-300 mt-2">Elevate Your Brand. Amplify Your Impact.</p>
<div className="flex gap-2 mt-4">
<a href="/packages" className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm">Packages</a>
<a href="/contact" className="border px-4 py-2 rounded-full text-sm">Contact</a>
</div>
<h2 className="text-xl font-bold mt-8">What We Do</h2>
<p className="text-sm text-gray-300 mt-2">Web Design • Branding • Marketing • Growth</p>
<h2 className="text-xl font-bold mt-8">Packages</h2>
<div className="grid gap-3 mt-3">
<div className="bg-zinc-900 p-4 rounded-2xl"><b>Starter - KSh 20k</b><p className="text-sm text-gray-300">1-5 Page Website</p></div>
<div className="bg-yellow-400 text-black p-4 rounded-2xl"><b>Growth - KSh 45k</b><p className="text-sm">Branding + Website + SEO</p></div>
<div className="bg-zinc-900 p-4 rounded-2xl"><b>Authority - KSh 90k</b><p className="text-sm text-gray-300">Full Brand + E-commerce</p></div>
</div>
<div className="bg-zinc-900 p-5 rounded-2xl mt-8 text-center">
<b>Ready to Elevate?</b>
<p className="text-sm text-gray-300 mt-1">We reply within 24 hours.</p>
<a href="/contact" className="inline-block bg-yellow-400 text-black px-5 py-2 rounded-full font-bold text-sm mt-3">Start Project</a>
</div>
<p className="text-center text-xs text-gray-500 mt-6">© 2026 Elevate Digital • Nairobi</p>
</main>);}
