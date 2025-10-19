import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const LandingPages = () => {
  const navigate = useNavigate();

  return (
    <main className='max-w-6xl mx-auto px-6 py-16'>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.99 }}
      >
        <div className='text-center'>
          <h1 className='text-xl md:text-5xl font-extrabold tracking-tight leading-tight'>
            AI <span className='text-indigo-600'>Tatoo</span> Generator
          </h1>
          <p className='mt-4 text-lg text-gray-600'>
            Type an idea➡️ get a clean, black-ink Tattoo design. No background, high contrast, ideal for skin art.
          </p>
        </div>
        <div className='mt-8 text-center'>
          <button
            className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md'
            onClick={() => navigate("/generate")}
          >
            Generate a Tattoo🔥
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 0.97 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="aspect-[3/1] w-full rounded-xl bg-gradient-to-br from-gray-50 to-pink-50 grid place-items-center mt-20"> 
            <div className="text-center">
              <div className="text-7xl mb-3">🖋️</div>
              <p className="text-gray-600 mt-10">Your AI tattoo will look like this</p>
            </div>
            <p className="text-gray-600">
              Build with react + Tailwind + openrouter and STOZ {'{codejavid}'}
            </p>
          </div>
        </motion.div>

      </motion.div>
    </main>
  )
}

export default LandingPages
