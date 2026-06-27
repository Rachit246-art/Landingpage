import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Premium Floating WhatsApp Button Component
 * 
 * Features:
 * - Positioned at bottom-left corner with responsive offsets.
 * - Continuous up-down floating animation.
 * - Expanding ripple pulse ring every 4 seconds.
 * - Hover scale (1.1x) and bounce effect.
 * - Smart scroll listener to dynamically float above the footer to prevent overlapping.
 * - Complete accessibility (Aria labels, keyboard focus ring).
 * 
 * @param {string} phoneNumber - WhatsApp phone number with country code (no '+' or spaces)
 * @param {string} prefilledMessage - Message to pre-fill in the chat URL
 * @param {string} footerSelector - CSS Selector for the footer element to avoid overlapping (e.g. 'footer' or '#footer')
 */
export default function WhatsAppButton({
  phoneNumber = '919876543210',
  prefilledMessage = 'Hi I want to know more about the Contract Drafting Course',
  footerSelector = 'footer',
}) {
  const [bottomOffset, setBottomOffset] = useState(24); // in pixels (matches the 24px requirement)

  // Format the WhatsApp API link
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(prefilledMessage)}`;

  useEffect(() => {
    const checkFooterOverlap = () => {
      if (typeof window === 'undefined') return;

      const footer = document.querySelector(footerSelector);
      if (!footer) {
        setBottomOffset(24);
        return;
      }

      const footerRect = footer.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Desktop size is 60px, Mobile is 52px. Use 60px as the padding basis.
      const buttonHeight = window.innerWidth >= 768 ? 60 : 52;
      const margin = 24; // Minimum margin from edge
      const buttonBaseFromViewportTop = viewportHeight - margin;

      // If the top of the footer has scrolled into the screen above the button's standard position
      if (footerRect.top < buttonBaseFromViewportTop) {
        const overlap = buttonBaseFromViewportTop - footerRect.top;
        setBottomOffset(margin + overlap + 8); // Extra 8px spacing
      } else {
        setBottomOffset(margin);
      }
    };

    window.addEventListener('scroll', checkFooterOverlap);
    window.addEventListener('resize', checkFooterOverlap);
    
    // Initial check
    checkFooterOverlap();

    return () => {
      window.removeEventListener('scroll', checkFooterOverlap);
      window.removeEventListener('resize', checkFooterOverlap);
    };
  }, [footerSelector]);

  return (
    <div
      style={{
        position: 'fixed',
        left: '24px',
        bottom: `${bottomOffset}px`,
        zIndex: 50,
        transition: 'bottom 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
      }}
      className="pointer-events-none"
    >
      <div className="relative pointer-events-auto flex items-center justify-center">
        
        {/* Ripple Pulse Rings (repeating every 4 seconds) */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1.8],
            opacity: [0.6, 0.3, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: 'easeOut',
          }}
          className="absolute w-full h-full rounded-full bg-[#25D366] -z-10"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.3, 1.6],
            opacity: [0.5, 0.2, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            repeatDelay: 1.5,
            delay: 0.6,
            ease: 'easeOut',
          }}
          className="absolute w-full h-full rounded-full bg-[#25D366] -z-10"
        />

        {/* Glassmorphic Shadow Base (creating the premium underneath blur) */}
        <div className="absolute -bottom-2 w-[85%] h-[20%] bg-black/25 rounded-full filter blur-[6px] -z-20 pointer-events-none" />

        {/* Main Interactive Button Link */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          
          // Continuous floating animation
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          
          // Hover scale & spring bounce effect
          whileHover={{
            scale: 1.1,
            y: -8,
            transition: {
              type: 'spring',
              stiffness: 400,
              damping: 15,
            },
          }}
          
          whileTap={{ scale: 0.95 }}
          
          className="
            relative
            flex items-center justify-center
            md:w-[60px] md:h-[60px]
            w-[52px] h-[52px]
            bg-[#25D366]
            text-white
            rounded-full
            border-4 border-white
            shadow-[0_8px_30px_rgb(0,0,0,0.12)]
            hover:shadow-[0_12px_40px_rgba(37,211,102,0.3)]
            focus:outline-none
            focus:ring-4
            focus:ring-[#25D366]/40
            focus:ring-offset-2
            transition-shadow
            duration-300
          "
        >
          {/* Custom official WhatsApp SVG for maximum premium brand authenticity */}
          <svg
            viewBox="0 0 90 90"
            className="w-[60%] h-[60%] fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M90,43.841c0,24.213-19.7,43.842-43.841,43.842c-7.723,0-15.025-2.007-21.457-5.513L0,90l8.075-23.857C4.437,59.62,2.318,51.98,2.318,43.841C2.318,19.629,22.018,0,46.159,0C70.3,0,90,19.629,90,43.841z M46.159,7.551c-20.015,0-36.307,16.292-36.307,36.29c0,8.148,2.695,15.674,7.24,21.722l-4.733,13.985l14.397-4.6c5.78,4.103,12.8,6.549,20.403,6.549c20.015,0,36.307-16.292,36.307-36.29C82.466,23.843,66.174,7.551,46.159,7.551z M66.902,56.071c-0.898-0.451-5.321-2.624-6.147-2.925c-0.829-0.301-1.43-0.451-2.031,0.451c-0.6,0.902-2.33,2.925-2.855,3.526c-0.528,0.602-1.054,0.677-1.953,0.226c-0.902-0.451-3.805-1.402-7.25-4.475c-2.68-2.392-4.492-5.346-5.018-6.248c-0.527-0.902-0.056-1.39,0.395-1.838c0.405-0.403,0.902-1.053,1.353-1.58c0.45-0.528,0.6-0.902,0.901-1.504c0.3-0.602,0.15-1.128-0.075-1.58c-0.226-0.451-2.031-4.887-2.783-6.692c-0.733-1.76-1.478-1.522-2.031-1.551c-0.526-0.028-1.127-0.034-1.728-0.034c-0.6,0-1.579,0.226-2.406,1.128c-0.826,0.902-3.155,3.083-3.155,7.519c0,4.436,3.229,8.722,3.68,9.324c0.451,0.602,6.353,9.7,15.39,13.606c2.15,0.929,3.829,1.483,5.138,1.899c2.158,0.686,4.124,0.589,5.678,0.357c1.733-0.259,5.321-2.18,6.072-4.286C67.578,60.809,67.799,56.522,66.902,56.071z" />
          </svg>
        </motion.a>
        
      </div>
    </div>
  );
}
