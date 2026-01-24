import { useState, useEffect, useRef } from 'react'

const TypingText = ({ 
  texts = [], 
  typingSpeed = 100, 
  deletingSpeed = 60, 
  className = '' 
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const textRef = useRef(null)
  const measureRef = useRef(null)
  const [circleLeft, setCircleLeft] = useState(0)
  const [circleWidth, setCircleWidth] = useState(0)

  useEffect(() => {
    if (texts.length === 0) return

    const currentFullText = texts[currentTextIndex]

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing mode
        if (currentText.length < currentFullText.length) {
          setCurrentText(currentFullText.substring(0, currentText.length + 1))
        } else {
          // Finished typing, immediately start deleting
          setIsDeleting(true)
        }
      } else {
        // Deleting mode
        if (currentText.length > 0) {
          setCurrentText(currentText.substring(0, currentText.length - 1))
        } else {
          // Finished deleting, immediately move to next text
          setIsDeleting(false)
          setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length)
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed, deletingSpeed])

  // Update circle position and width based on text
  useEffect(() => {
    if (measureRef.current && currentText.length > 0) {
      // Measure text up to current position
      const textWidth = measureRef.current.offsetWidth
      
      // Get the last character to measure its width
      const lastChar = currentText[currentText.length - 1]
      if (lastChar) {
        // Create a temporary element to measure single character width
        const tempSpan = document.createElement('span')
        tempSpan.style.visibility = 'hidden'
        tempSpan.style.position = 'absolute'
        tempSpan.style.whiteSpace = 'pre'
        tempSpan.style.fontSize = window.getComputedStyle(measureRef.current).fontSize
        tempSpan.style.fontFamily = window.getComputedStyle(measureRef.current).fontFamily
        tempSpan.style.fontWeight = window.getComputedStyle(measureRef.current).fontWeight
        tempSpan.style.letterSpacing = window.getComputedStyle(measureRef.current).letterSpacing
        tempSpan.textContent = lastChar === '\n' ? ' ' : lastChar
        document.body.appendChild(tempSpan)
        const charWidth = tempSpan.offsetWidth
        document.body.removeChild(tempSpan)
        
        // Position circle at the end of text, width covers the character
        setCircleLeft(textWidth - charWidth)
        setCircleWidth(Math.max(charWidth, 20)) // Minimum 20px, or character width
      } else {
        setCircleLeft(textWidth)
        setCircleWidth(20)
      }
    } else {
      setCircleLeft(0)
      setCircleWidth(0)
    }
  }, [currentText])

  return (
    <div className={`flex items-start relative ${className}`}>
      <div className="relative inline-block">
        {/* Hidden span to measure text width */}
        <span
          ref={measureRef}
          className="absolute invisible whitespace-pre-line font-talina font-bold tracking-wide"
          style={{
            lineHeight: '1.6',
            fontFeatureSettings: '"liga" 1, "kern" 1',
          }}
        >
          {currentText}
        </span>

        {/* Single red circle that highlights letters as it moves */}
        <span 
          className="absolute bg-red-500 rounded-full transition-all duration-75 ease-linear"
          style={{
            width: `${circleWidth}px`,
            height: '1.2em', // Match line height for better coverage
            left: `${circleLeft}px`,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            opacity: currentText.length > 0 ? 0.3 : 0, // Semi-transparent to see text through it
            borderRadius: '9999px',
          }}
        />
        
        {/* Text content */}
        <span 
          ref={textRef}
          className="relative whitespace-pre-line font-talina font-bold tracking-wide text-white"
          style={{
            lineHeight: '1.6',
            fontFeatureSettings: '"liga" 1, "kern" 1',
          }}
        >
          {currentText}
          <span className="animate-pulse text-white ml-0.5">|</span>
        </span>
      </div>
    </div>
  )
}

export default TypingText
