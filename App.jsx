import React, { useState } from 'react'

function App() {
  const [aiResponse, setAiResponse] = useState('')

  const handleAiQuery = async (e) => {
    e.preventDefault()
    const query = e.target.elements.query.value
    setAiResponse("🤖 AI says: We'll provide guidance soon based on your question: " + query)
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50 text-gray-800">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold">Lockridge & Co. Lending</h1>
        <p className="text-lg mt-2">NMLS #2682853</p>
      </header>

      <main className="max-w-3xl mx-auto space-y-12">
        
        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">About Us</h2>
          <p>
            At Lockridge & Co. Lending, we provide tailored mortgage solutions to fit your needs. 
            Whether you're buying your first home, refinancing, or exploring investment opportunities, 
            we guide you every step of the way.
          </p>
        </section>

        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Loan Products</h2>
          <ul className="list-disc list-inside">
            <li>Conventional Loans</li>
            <li>FHA, VA, and USDA Loans</li>
            <li>Jumbo Loans</li>
            <li>Refinancing Options</li>
            <li>And more…</li>
          </ul>
        </section>

        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Estimate Your Loan</h2>
          <a href="https://www.blink.mortgage/app/signup/partner/3OF56JLA/THHM4YMD" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            Start Your Loan Estimate with Blink
          </a>
        </section>

        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Apply Now</h2>
          <a href="https://www.blink.mortgage/app/signup/partner/3OF56JLA/THHM4YMD" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            Complete Your Loan Application
          </a>
        </section>

        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">AI Mortgage Assistant</h2>
          <form onSubmit={handleAiQuery} className="space-y-3">
            <input 
              type="text" 
              name="query" 
              placeholder="Ask me about mortgages..." 
              className="w-full border rounded p-2"
            />
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Ask</button>
          </form>
          {aiResponse && (
            <p className="mt-3 p-3 bg-gray-100 rounded">{aiResponse}</p>
          )}
        </section>

        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Schedule a Call</h2>
          <a href="https://calendly.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            Book with Calendly
          </a>
        </section>

        <section className="p-6 bg-white shadow rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Contact Us</h2>
          <form action="https://formspree.io/f/{your_form_id}" method="POST" className="space-y-3">
            <input type="text" name="name" placeholder="Your Name" className="w-full border rounded p-2"/>
            <input type="email" name="email" placeholder="Your Email" className="w-full border rounded p-2"/>
            <textarea name="message" placeholder="Your Message" className="w-full border rounded p-2"></textarea>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Send</button>
          </form>
        </section>

        <section className="p-6 bg-white shadow rounded-2xl text-center">
          <h2 className="text-2xl font-semibold mb-2">Follow Us</h2>
          <p>Social media links coming soon!</p>
        </section>
      </main>

      <footer className="text-center mt-12 text-gray-500">
        © {new Date().getFullYear()} Lockridge & Co. Lending
      </footer>
    </div>
  )
}

export default App
