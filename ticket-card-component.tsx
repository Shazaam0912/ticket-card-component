import React from 'react';
import { CheckCircle2 } from 'lucide-react';

// --- Main App Component ---

const App: React.FC = () => {
  return (
    <div className="min-h-screen p-4 md:p-8 font-space-grotesk text-white bg-[#050505] flex items-center justify-center relative">
      {/* Global Styles for Gradients and Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        .font-space-grotesk {
          font-family: 'Space Grotesk', sans-serif;
        }

        body {
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.1) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.1) 0%, transparent 40%);
          margin: 0;
          background-color: #050505;
        }

        .text-primary-gradient {
          background-image: linear-gradient(90deg, #818cf8, #c084fc);
        }

        .bg-dashed-line {
          background-image: linear-gradient(to right, #333 50%, transparent 50%);
          background-size: 12px 1px;
          background-repeat: repeat-x;
        }

        .btn {
            display: block;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
        }

        /* Define the custom property for the rotation angle */
        @property --gradient-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        /* --- BUTTON STYLE: UNIFIED ROTATING GRADIENT --- */
        .btn-get-pass {
            position: relative;
            width: 100%;
            padding: 10px 24px;
            border-radius: 9999px; 
            font-weight: 700;
            font-size: 1.125rem;
            color: #ffffff;
            border: 2px solid transparent;
            
            /* Background Layering Strategy:
               1. linear-gradient: The inner black background (clipped to padding).
               2. conic-gradient: SINGLE rotating layer containing BOTH bright and dark sections.
            */
            background: 
                /* 1. Inner Black Body */
                linear-gradient(#050505, #050505) padding-box,
                
                /* 2. Unified Rotating Gradient */
                conic-gradient(
                    from var(--gradient-angle) at 50% 50%,
                    
                    /* --- DARKER SECTION ("Thinner" part) --- */
                    #2b6669 0deg,          /* Dark Cyan */
                    #37376b 45deg,         /* Dark Purple */
                    #6e6030 80deg,         /* Dark Gold fading into Bright */
                    
                    /* --- BRIGHT SECTION ("Thicker" part) --- */
                    #f5d76e 90deg,         /* HEAD: Bright Gold */
                    #5ea83e 135deg,        /* Bright Green */
                    #63e2e8 180deg,        /* Mid: Bright Cyan */
                    #7c7bf0 225deg,        /* Bright Purple */
                    #f5d76e 270deg,        /* TAIL: Bright Gold */
                    
                    /* --- DARKER SECTION CONTINUED --- */
                    #6e6030 280deg,        /* Dark Gold fading out from Bright */
                    #2a4c1b 315deg,        /* Dark Green */
                    #2b6669 360deg         /* Dark Cyan (Loops to 0deg) */
                ) border-box;
            
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
            
            /* Animates the entire gradient (dark and bright parts together) */
            animation: gradient-rotate 4s linear infinite;
            
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        @keyframes gradient-rotate {
          0% { --gradient-angle: 0deg; }
          100% { --gradient-angle: 360deg; }
        }
        
        .btn-get-pass:hover {
             transform: translateY(-2px);
             box-shadow: 0 6px 20px rgba(99, 226, 232, 0.15);
        }

        .w-100 { width: 100%; }

        /* --- WRAPPER FOR LEAK EFFECT --- */
        .ticket-card-wrapper {
            position: relative;
            z-index: 10;
        }

        /* The ambient background glow (The Leak) */
        .ticket-card-wrapper::before {
            content: "";
            position: absolute;
            z-index: -1; /* Strictly behind the card */
            
            bottom: -30px; 
            left: -5%; 
            width: 110%; 
            height: 100px; 
            
            border-radius: 100%; 
            
            /* Exact match of the unified gradient */
            background: conic-gradient(
                    from var(--gradient-angle) at 50% 50%,
                    #2b6669 0deg,
                    #37376b 45deg,
                    #6e6030 80deg,
                    #f5d76e 90deg,
                    #5ea83e 135deg,
                    #63e2e8 180deg,
                    #7c7bf0 225deg,
                    #f5d76e 270deg,
                    #6e6030 280deg,
                    #2a4c1b 315deg,
                    #2b6669 360deg
                );
            
            filter: blur(40px);
            
            animation: gradient-rotate 4s linear infinite;

            opacity: 0;
            transition: opacity 0.6s ease-out;
        }

        /* On hover of the wrapper, fade in the leak */
        .ticket-card-wrapper:hover::before {
            opacity: 0.8; 
        }

        /* --- TICKET CARD STYLES --- */
        .ticket-card {
            position: relative;
            z-index: 20; 
            background: #0a0a0a;
            border: 1px solid #333;
            transition: all 0.3s ease-in-out;
        }

        /* On hover of the wrapper, change card styles */
        .ticket-card-wrapper:hover .ticket-card {
            border-color: #555; 
            transform: translateY(-8px); 
            box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.8);
        }

        .notch-circle {
            background: #050505;
            border: 1px solid #333;
            transition: border-color 0.3s ease-in-out;
        }

        /* On hover of the wrapper, change notch border color */
        .ticket-card-wrapper:hover .notch-circle {
            border-color: #555;
        }
      `}</style>

      {/* Wrapper for the card and the leak effect */}
      <div className="ticket-card-wrapper w-full max-w-sm">
        {/* Single Ticket Card (General Pass) */}
        <div
          className="
            ticket-card
            flex flex-col h-full rounded-[20px] relative 
            overflow-visible shadow-2xl shadow-black/50
          "
        >
          {/* Header */}
          <div className="p-6 pb-4">
            <div>
              <h4 className="text-2xl font-bold mb-1 text-white">
                General Pass
              </h4>
            </div>
            <h4 className="text-3xl font-bold text-white">
              INR 3,821
            </h4>
          </div>

          {/* Divider with Notches */}
          <div className="relative w-full h-[1px] my-4 bg-dashed-line">
            
            {/* Left Notch Container */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-[1px] w-[13px] h-[26px] overflow-hidden z-10">
                <div className="notch-circle absolute top-0 -left-[13px] w-[24px] h-[24px] rounded-full"></div>
            </div>
            
            {/* Right Notch Container */}
            <div className="absolute top-1/2 -translate-y-1/2 -right-[1px] w-[13px] h-[26px] overflow-hidden z-10">
                <div className="notch-circle absolute top-0 left-0 w-[24px] h-[24px] rounded-full"></div>
            </div>

          </div>

          {/* Body */}
          <div className="p-6 pt-0 flex-grow flex flex-col justify-between">
            <div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-gray-300 text-[0.95rem] leading-snug">
                  <span className="shrink-0 mt-[2px]"><CheckCircle2 className="w-5 h-5 text-white" /></span>
                  <span>2-day general access to the IBW2025 Conference</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-[0.95rem] leading-snug">
                  <span className="shrink-0 mt-[2px]"><CheckCircle2 className="w-5 h-5 text-white" /></span>
                  <span>F&B at the IBW2025 Conference</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-[0.95rem] leading-snug">
                  <span className="shrink-0 mt-[2px]"><CheckCircle2 className="w-5 h-5 text-white" /></span>
                  <span>Access to IBW2025 Afterparty</span>
                </li>
              </ul>
            </div>

            <a className="btn btn-get-pass w-100" href="#" onClick={(e) => e.preventDefault()}>
               Get Pass
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
