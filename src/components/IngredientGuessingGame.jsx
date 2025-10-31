/*
 * StreetEats - Ingredient Guessing Game (Tourist Exclusive)
 * Interactive game with cultural trivia and discount rewards
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { FREE_FIRST_ORDER_KEY, TOTAL_INGREDIENT_QUESTIONS } from './PlayAndWinModal';

const PERFECT_INGREDIENT_TARGET = TOTAL_INGREDIENT_QUESTIONS;

// Game rounds data with cultural elements
const gameRounds = [
  {
    dish: "Pani Puri",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop",
    options: ["Tamarind Water", "Lemon Juice", "Vinegar", "Mint Sauce"],
    correctAnswer: "Tamarind Water",
    hints: [
      "This ingredient comes from a pod-shaped fruit 🌿",
      "It's naturally sour and used in many Indian chutneys",
      "The water is called 'teekha paani' meaning spicy water"
    ],
    culturalTrivia: "Pani Puri has different names across India! In Mumbai it's Pani Puri, in Delhi it's Gol Gappa, and in Kolkata it's Phuchka. The dish originated in the ancient kingdom of Magadha (modern-day Bihar) and has been enjoyed for over 2000 years! 🗺️"
  },
  {
    dish: "Vada Pav",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    options: ["Potato", "Cauliflower", "Paneer", "Onion"],
    correctAnswer: "Potato",
    hints: [
      "This vegetable was brought to India by the Portuguese 🥔",
      "It's mashed and spiced with green chilies and ginger",
      "The word 'Vada' means fritter in Marathi"
    ],
    culturalTrivia: "Vada Pav was invented in 1966 by Ashok Vaidya near Dadar railway station. He created it as an affordable meal for textile mill workers. Today, Mumbai consumes over 2 million Vada Pavs daily, earning it the title 'Mumbai's Burger'! 🚂"
  },
  {
    dish: "Dosa",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop",
    options: ["Rice & Lentils", "Wheat & Gram", "Corn & Beans", "Semolina & Rice"],
    correctAnswer: "Rice & Lentils",
    hints: [
      "The batter is fermented overnight for 8-12 hours ⏰",
      "Black gram lentils (urad dal) are essential for fermentation",
      "The ratio is typically 3:1 rice to lentils"
    ],
    culturalTrivia: "Dosa originated in South India over 1000 years ago! The fermentation process was discovered accidentally when someone forgot rice and lentil batter overnight. The largest dosa ever made was 2.1 meters long in Delhi. In Tamil Nadu, there are over 50 varieties of dosa! 📏"
  }
];

// Sound effects
const playSound = (type) => {
  // Sound effects for better user experience
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  const frequencies = {
    correct: [523, 659, 784], // C-E-G chord
    wrong: [220, 196], // Wrong sound
    trivia: [440, 554, 659], // Nice melody
    next: [330, 392], // Forward sound
    perfect: [523, 659, 784, 1047], // Victory fanfare
    good: [392, 494, 587], // Good job sound
    complete: [262, 330, 392], // Completion sound
    start: [392, 523], // Game start
    close: [392, 330], // Close sound
    restart: [330, 392, 523] // Restart sound
  };
  
  const freq = frequencies[type] || [440];
  
  freq.forEach((f, i) => {
    setTimeout(() => {
      oscillator.frequency.setValueAtTime(f, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    }, i * 100);
  });
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
};

// Progress Bar Component
const GameProgressBar = ({ currentRound, totalRounds, score }) => (
  <motion.div 
    className="mb-8"
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <div className="flex justify-between items-center mb-4">
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Round {currentRound} of {totalRounds}
      </span>
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Score: {score}/{totalRounds}
      </span>
    </div>
    
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
      <motion.div 
        className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${(currentRound / totalRounds) * 100}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
    
    <div className="flex justify-between mt-2">
      {Array.from({ length: totalRounds }, (_, i) => (
        <motion.div
          key={i}
          className={`w-3 h-3 rounded-full ${
            i < currentRound - 1 
              ? 'bg-green-500' 
              : i === currentRound - 1 
                ? 'bg-orange-500' 
                : 'bg-gray-300 dark:bg-gray-600'
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.1 }}
        />
      ))}
    </div>
  </motion.div>
);

// Option Button Component
const OptionButton = ({ option, isSelected, isCorrect, isWrong, onClick, disabled }) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all duration-300 ${
        isCorrect
          ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
          : isWrong
            ? 'bg-red-100 dark:bg-red-900/30 border-red-500 text-red-700 dark:text-red-300'
            : isSelected
              ? 'bg-orange-100 dark:bg-orange-900/30 border-orange-500 text-orange-700 dark:text-orange-300'
              : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900/20'
      }`}
      whileHover={!disabled ? { scale: 1.02, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      <div className="flex items-center justify-between">
        <span>{option}</span>
        {disabled && isCorrect && <span className="text-2xl">✅</span>}
        {disabled && isWrong && <span className="text-2xl">❌</span>}
      </div>
    </motion.button>
  );
};

const FreeOrderCelebration = ({ onClose }) => {
  const confettiPieces = useMemo(() => {
    const emojis = ['🎉', '🎊', '🥳', '🍽️', '✨', '🌟'];
    return Array.from({ length: 18 }, (_, index) => ({
      id: index,
      emoji: emojis[index % emojis.length],
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 3 + Math.random() * 2
    }));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative max-w-xl w-full mx-6 p-8 rounded-3xl text-center text-white shadow-2xl bg-gradient-to-br from-emerald-500 via-green-500 to-amber-400 overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 250, damping: 18 }}
      >
        <div className="absolute inset-0 pointer-events-none">
          {confettiPieces.map(piece => (
            <motion.span
              key={piece.id}
              className="absolute text-3xl lg:text-4xl"
              style={{ left: `${piece.left}%`, top: '-10%' }}
              animate={{ y: ['-10%', '110%'], rotate: [0, 15, -15, 0] }}
              transition={{ duration: piece.duration, repeat: Infinity, delay: piece.delay, ease: 'easeInOut' }}
            >
              {piece.emoji}
            </motion.span>
          ))}
        </div>

        <div className="relative">
          <motion.div
            className="text-6xl mb-4"
            initial={{ scale: 0.7, rotate: -10 }}
            animate={{ scale: 1.1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 12 }}
          >
            🎊
          </motion.div>
          <motion.h3
            className="text-3xl font-extrabold mb-2 drop-shadow-lg"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Incredible!
          </motion.h3>
          <motion.p
            className="text-lg leading-relaxed mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            You guessed all 8 ingredients right — your first order is <strong>FREE</strong>! 🎁
          </motion.p>
          <motion.div
            className="bg-white/20 border border-white/40 backdrop-blur-sm rounded-2xl p-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm font-medium">
              This reward is now saved to your account. Head over to checkout to enjoy a 100% discount on your first StreetEats order!
            </p>
          </motion.div>
          <motion.button
            onClick={onClose}
            className="relative z-10 inline-flex items-center justify-center w-full py-4 rounded-2xl font-bold text-lg bg-white text-emerald-600 hover:bg-emerald-50 transition-colors shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            🎯 Keep Exploring Flavours
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

FreeOrderCelebration.propTypes = {
  onClose: PropTypes.func.isRequired
};

// Main Game Component
const IngredientGuessingGame = ({ isOpen, onClose, onDiscountWon, vendor }) => {
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctIngredientCount, setCorrectIngredientCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [showTrivia, setShowTrivia] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [finalDiscount, setFinalDiscount] = useState(0);
  const [showHint, setShowHint] = useState(0);
  const [showFreeOrderCelebration, setShowFreeOrderCelebration] = useState(false);
  const [hasFreeOrderReward, setHasFreeOrderReward] = useState(false);
  const gameRef = useRef(null);

  const currentRound = gameRounds[currentRoundIndex];
  const totalRounds = gameRounds.length;

  useEffect(() => {
    const syncRewardState = () => {
      if (typeof window === 'undefined') return;
      const storedValue = localStorage.getItem(FREE_FIRST_ORDER_KEY) === 'true';
      setHasFreeOrderReward(storedValue);
    };

    syncRewardState();
    window.addEventListener('free-first-order-awarded', syncRewardState);
    window.addEventListener('free-first-order-redeemed', syncRewardState);

    return () => {
      window.removeEventListener('free-first-order-awarded', syncRewardState);
      window.removeEventListener('free-first-order-redeemed', syncRewardState);
    };
  }, []);

  // Reset game when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentRoundIndex(0);
      setScore(0);
      setCorrectIngredientCount(0);
      setSelectedOption('');
      setShowResult(false);
      setShowTrivia(false);
      setGameCompleted(false);
      setFinalDiscount(0);
      setShowHint(0);
      setShowFreeOrderCelebration(false);
      playSound('start');
    }
  }, [isOpen]);

  // Auto-reveal hints
  useEffect(() => {
    if (isOpen && !gameCompleted && !showResult) {
      const hintTimers = [
        setTimeout(() => setShowHint(1), 3000),
        setTimeout(() => setShowHint(2), 6000),
        setTimeout(() => setShowHint(3), 9000)
      ];
      
      return () => hintTimers.forEach(clearTimeout);
    }
  }, [currentRoundIndex, isOpen, gameCompleted, showResult]);

  const handleOptionSelect = (option) => {
    if (showResult) return;
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption === currentRound.correctAnswer;
    let updatedCorrectCount = correctIngredientCount;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      updatedCorrectCount = correctIngredientCount + 1;
      setCorrectIngredientCount(updatedCorrectCount);
      playSound('correct');
    } else {
      playSound('wrong');
    }

    if (
      isCorrect &&
      !hasFreeOrderReward &&
      !showFreeOrderCelebration &&
      updatedCorrectCount === PERFECT_INGREDIENT_TARGET
    ) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(FREE_FIRST_ORDER_KEY, 'true');
        window.dispatchEvent(new Event('free-first-order-awarded'));
      }
      setHasFreeOrderReward(true);
      setShowFreeOrderCelebration(true);
      playSound('perfect');
    }
    
    setShowResult(true);
    
    // Show result for 2 seconds, then show trivia
    setTimeout(() => {
      setShowTrivia(true);
      playSound('trivia');
    }, 2000);
  };

  const handleNextRound = () => {
    if (currentRoundIndex < totalRounds - 1) {
      setCurrentRoundIndex(prev => prev + 1);
      setSelectedOption('');
      setShowResult(false);
      setShowTrivia(false);
      setShowHint(0);
      playSound('next');
    } else {
      // Game completed
      const finalScore = score + (selectedOption === currentRound.correctAnswer ? 1 : 0);
      let discount = 0;
      
      if (finalScore === totalRounds) {
        discount = 30; // Perfect score
        playSound('perfect');
      } else if (finalScore >= Math.ceil(totalRounds * 0.67)) {
        discount = 20; // 2/3 correct
        playSound('good');
      } else {
        discount = 10; // Participation reward
        playSound('complete');
      }
      
      setFinalDiscount(discount);
      setGameCompleted(true);
      
      if (discount > 0 && onDiscountWon) {
        onDiscountWon(discount, vendor);
      }
    }
  };

  const handleCloseGame = () => {
    playSound('close');
    onClose();
  };

  const resetGame = () => {
    setCurrentRoundIndex(0);
    setScore(0);
    setSelectedOption('');
    setShowResult(false);
    setShowTrivia(false);
    setGameCompleted(false);
    setFinalDiscount(0);
    setShowHint(0);
      setShowFreeOrderCelebration(false);
    playSound('restart');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          ref={gameRef}
          className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 p-6 text-white rounded-t-3xl">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">🎮 Ingredient Challenge</h2>
                <p className="text-purple-100">Discover the secrets of Indian street food!</p>
              </div>
              <motion.button
                onClick={handleCloseGame}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <span className="text-2xl">✕</span>
              </motion.button>
            </div>
          </div>

          <div className="p-8">
            {!gameCompleted ? (
              <>
                {/* Progress Bar */}
                <GameProgressBar 
                  currentRound={currentRoundIndex + 1} 
                  totalRounds={totalRounds} 
                  score={score} 
                />

                {/* Current Round */}
                {!showTrivia ? (
                  <motion.div
                    key={currentRoundIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Dish Image */}
                    <div className="relative mb-6">
                      <motion.img
                        src={currentRound.image}
                        alt={currentRound.dish}
                        className="w-full h-48 object-cover rounded-2xl shadow-lg"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      />
                      <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-xl backdrop-blur-sm">
                        <h3 className="text-xl font-bold">{currentRound.dish}</h3>
                      </div>
                    </div>

                    {/* Question */}
                    <motion.div
                      className="mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                        What's the key ingredient that makes this dish special?
                      </h4>
                      
                      {/* Hints */}
                      <div className="space-y-2 mb-6">
                        {currentRound.hints.slice(0, showHint).map((hint, index) => (
                          <motion.div
                            key={index}
                            className="flex items-start space-x-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-700"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.3 }}
                          >
                            <span className="text-orange-600 dark:text-orange-400 font-bold">💡</span>
                            <p className="text-gray-700 dark:text-gray-300 text-sm">{hint}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Options */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {currentRound.options.map((option, index) => (
                        <motion.div
                          key={option}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                        >
                          <OptionButton
                            option={option}
                            isSelected={selectedOption === option}
                            isCorrect={showResult && option === currentRound.correctAnswer}
                            isWrong={showResult && selectedOption === option && option !== currentRound.correctAnswer}
                            onClick={() => handleOptionSelect(option)}
                            disabled={showResult}
                          />
                        </motion.div>
                      ))}
                    </div>

                    {/* Submit Button */}
                    {!showResult && (
                      <motion.button
                        onClick={handleSubmitAnswer}
                        disabled={!selectedOption}
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                        whileHover={selectedOption ? { scale: 1.02, y: -2 } : {}}
                        whileTap={selectedOption ? { scale: 0.98 } : {}}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                      >
                        {selectedOption ? '🔍 Check Answer!' : 'Select an answer first'}
                      </motion.button>
                    )}

                    {/* Result Display */}
                    <AnimatePresence>
                      {showResult && (
                        <motion.div
                          className={`mt-6 p-6 rounded-xl text-center ${
                            selectedOption === currentRound.correctAnswer
                              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700'
                              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700'
                          }`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: "spring", stiffness: 500 }}
                        >
                          {selectedOption === currentRound.correctAnswer ? (
                            <>
                              <div className="text-6xl mb-3">🎉</div>
                              <h4 className="text-xl font-bold text-green-600 dark:text-green-400 mb-2">
                                Correct!
                              </h4>
                              <p className="text-green-700 dark:text-green-300">
                                Well done! {currentRound.correctAnswer} is indeed the key ingredient.
                              </p>
                            </>
                          ) : (
                            <>
                              <div className="text-6xl mb-3">🤔</div>
                              <h4 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">
                                Not quite!
                              </h4>
                              <p className="text-red-700 dark:text-red-300">
                                The correct answer is <strong>{currentRound.correctAnswer}</strong>.
                              </p>
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  /* Cultural Trivia */
                  <motion.div
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="text-6xl mb-4">📚</div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                      Did You Know?
                    </h3>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-700 mb-6">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {currentRound.culturalTrivia}
                      </p>
                    </div>
                    
                    <motion.button
                      onClick={handleNextRound}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {currentRoundIndex < totalRounds - 1 ? '➡️ Next Round' : '🏁 View Results'}
                    </motion.button>
                  </motion.div>
                )}
              </>
            ) : (
              /* Game Completion */
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-8xl mb-6">
                  {finalDiscount === 30 ? '🏆' : finalDiscount === 20 ? '🎖️' : '👏'}
                </div>
                
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  Game Complete!
                </h3>
                
                <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-6 rounded-xl border border-orange-200 dark:border-orange-700 mb-6">
                  <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">
                    You scored <strong>{score + (selectedOption === currentRound.correctAnswer ? 1 : 0)}</strong> out of <strong>{totalRounds}</strong>!
                  </p>
                  
                  {finalDiscount > 0 && (
                    <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg border border-green-300 dark:border-green-600 mb-4">
                      <div className="text-4xl mb-2">🎁</div>
                      <h4 className="text-xl font-bold text-green-600 dark:text-green-400 mb-2">
                        Congratulations!
                      </h4>
                      <p className="text-green-700 dark:text-green-300">
                        You've earned a <strong>{finalDiscount}% discount</strong> on your order{vendor?.name ? ` from ${vendor.name}` : ''}!
                      </p>
                      <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                        ✨ Discount automatically applied to your cart
                      </p>
                    </div>
                  )}
                  
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg border border-blue-300 dark:border-blue-600">
                    <div className="text-4xl mb-2">🌟</div>
                    <p className="text-blue-700 dark:text-blue-300">
                      You've learned about the rich culinary heritage of Indian street food! Keep exploring to discover more flavors.
                    </p>
                  </div>

                  {hasFreeOrderReward && (
                    <div className="mt-4 bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-lg border border-emerald-300 dark:border-emerald-600">
                      <div className="text-4xl mb-2">🎉</div>
                      <p className="text-emerald-700 dark:text-emerald-300 font-semibold">
                        Free first order unlocked! Visit your cart to enjoy a 100% discount on checkout.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 justify-center flex-wrap">
                  <motion.button
                    onClick={handleCloseGame}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🛒 Continue Shopping
                  </motion.button>
                  
                  <motion.button
                    onClick={resetGame}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🔄 Play Again
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>

          <AnimatePresence>
            {showFreeOrderCelebration && (
              <FreeOrderCelebration onClose={() => setShowFreeOrderCelebration(false)} />
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

IngredientGuessingGame.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onDiscountWon: PropTypes.func,
  vendor: PropTypes.object
};

GameProgressBar.propTypes = {
  currentRound: PropTypes.number.isRequired,
  totalRounds: PropTypes.number.isRequired,
  score: PropTypes.number.isRequired
};

OptionButton.propTypes = {
  option: PropTypes.string.isRequired,
  isSelected: PropTypes.bool.isRequired,
  isCorrect: PropTypes.bool.isRequired,
  isWrong: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired
};

export default IngredientGuessingGame;