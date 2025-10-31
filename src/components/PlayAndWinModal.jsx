import React, { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

export const FREE_FIRST_ORDER_KEY = 'freeFirstOrder';
export const GAME_DURATION_SECONDS = 15;
export const TOTAL_INGREDIENT_QUESTIONS = 8;

const defaultDishIngredients = [
  'Turmeric',
  'Coriander Powder',
  'Cumin Seeds',
  'Ginger',
  'Garlic',
  'Red Chili Powder',
  'Fresh Coriander',
  'Salt'
];

const dishIngredientMap = {
  'Chole Bhature': [
    'Chickpeas',
    'Maida Flour',
    'Baking Soda',
    'Ajwain Seeds',
    'Onion',
    'Tomato',
    'Garam Masala',
    'Ginger-Garlic Paste'
  ],
  'Butter Chicken': [
    'Chicken',
    'Tomato Puree',
    'Butter',
    'Fresh Cream',
    'Kasuri Methi',
    'Garam Masala',
    'Garlic',
    'Honey'
  ],
  'Rajma Chawal': [
    'Kidney Beans',
    'Basmati Rice',
    'Onion',
    'Tomato',
    'Cumin Seeds',
    'Ghee',
    'Green Chilies',
    'Bay Leaf'
  ],
  Kulfi: [
    'Full-Fat Milk',
    'Condensed Milk',
    'Cardamom',
    'Pistachios',
    'Saffron',
    'Sugar',
    'Rose Water',
    'Almond Slivers'
  ],
  'Classic Vada Pav': [
    'Potatoes',
    'Gram Flour',
    'Mustard Seeds',
    'Garlic',
    'Green Chilies',
    'Curry Leaves',
    'Pav Buns',
    'Tamarind Chutney'
  ],
  'Pav Bhaji': [
    'Boiled Potatoes',
    'Green Peas',
    'Pav Bhaji Masala',
    'Butter',
    'Tomato',
    'Capsicum',
    'Onion',
    'Coriander Leaves'
  ],
  'Gujarati Thali': [
    'Dal',
    'Rotli',
    'Shaak',
    'Kadhi',
    'Khichdi',
    'Chutney',
    'Papad',
    'Ghee'
  ],
  'Mumbai Cutting Chai': [
    'CTC Tea',
    'Water',
    'Milk',
    'Sugar',
    'Ginger',
    'Cardamom',
    'Masala Blend',
    'Tea Strainer'
  ],
  'Fish Curry Rice': [
    'Fish Fillets',
    'Mustard Oil',
    'Panch Phoron',
    'Turmeric',
    'Tomato',
    'Mustard Paste',
    'Green Chilies',
    'Fresh Coriander'
  ],
  Rasgulla: [
    'Chenna',
    'Sugar Syrup',
    'Cardamom',
    'Rose Water',
    'Water',
    'Lemon Juice',
    'Flour Dusting',
    'Saffron'
  ],
  'Puchka (Pani Puri)': [
    'Semolina',
    'Boiled Potato',
    'Tamarind Pulp',
    'Black Chickpeas',
    'Mint Leaves',
    'Cumin Powder',
    'Black Salt',
    'Spiced Water'
  ],
  'Mishti Doi': [
    'Caramelized Sugar',
    'Full-Fat Milk',
    'Yogurt Culture',
    'Cardamom',
    'Jaggery',
    'Clay Pots',
    'Nutmeg',
    'Saffron'
  ],
  'Masala Dosa': [
    'Rice Batter',
    'Urad Dal',
    'Potato Masala',
    'Curry Leaves',
    'Mustard Seeds',
    'Ghee',
    'Green Chilies',
    'Turmeric'
  ],
  'Sambar Rice': [
    'Toor Dal',
    'Tamarind',
    'Drumsticks',
    'Curry Leaves',
    'Mustard Seeds',
    'Sambar Powder',
    'Rice',
    'Red Chilies'
  ],
  'Hyderabadi Biryani': [
    'Basmati Rice',
    'Marinated Meat',
    'Saffron Milk',
    'Browned Onions',
    'Mint Leaves',
    'Fried Cashews',
    'Ghee',
    'Whole Spices'
  ],
  'Lucknowi Biryani': [
    'Seeraga Samba Rice',
    'Mutton',
    'Yogurt',
    'Browned Onions',
    'Saffron',
    'Kevra Water',
    'Garlic-Ginger Paste',
    'Whole Spices'
  ],
  Dhokla: [
    'Gram Flour',
    'Semolina',
    'Yogurt',
    'Eno Fruit Salt',
    'Mustard Seeds',
    'Curry Leaves',
    'Green Chilies',
    'Coriander Leaves'
  ],
  'Dal Baati Churma': [
    'Wheat Flour',
    'Semolina',
    'Ghee',
    'Moong Dal',
    'Toor Dal',
    'Jaggery',
    'Cardamom',
    'Cloves'
  ],
  'Litti Chokha': [
    'Whole Wheat Flour',
    'Sattu',
    'Mustard Oil',
    'Onion',
    'Garlic',
    'Green Chilies',
    'Nigella Seeds',
    'Tomato'
  ],
  'Butter Naan': [
    'Maida Flour',
    'Yeast',
    'Yogurt',
    'Warm Milk',
    'Sugar',
    'Salt',
    'Butter',
    'Garlic'
  ],
  'Seekh Kebab': [
    'Ground Meat',
    'Onion',
    'Coriander',
    'Green Chilies',
    'Garam Masala',
    'Ginger-Garlic Paste',
    'Cumin',
    'Lemon Juice'
  ],
  'Dahi Bhalla': [
    'Urad Dal',
    'Moong Dal',
    'Yogurt',
    'Tamarind Chutney',
    'Mint Chutney',
    'Roasted Cumin',
    'Black Salt',
    'Sev'
  ],
  'Papdi Chaat': [
    'Papdi',
    'Boiled Potatoes',
    'Chickpeas',
    'Yogurt',
    'Tamarind Chutney',
    'Mint Chutney',
    'Sev',
    'Chaat Masala'
  ],
  'Aloo Tikki': [
    'Boiled Potatoes',
    'Green Peas',
    'Breadcrumbs',
    'Ginger',
    'Green Chilies',
    'Coriander Leaves',
    'Chaat Masala',
    'Tamarind Chutney'
  ],
  Paranthas: [
    'Whole Wheat Flour',
    'Ghee',
    'Salt',
    'Potato Filling',
    'Onion',
    'Ajwain',
    'Green Chilies',
    'Coriander Leaves'
  ],
  'Delhi Chaat': [
    'Papdi',
    'Yogurt',
    'Boiled Potatoes',
    'Chickpeas',
    'Sev',
    'Tamarind Chutney',
    'Mint Chutney',
    'Chaat Masala'
  ],
  'Filter Coffee': [
    'Coffee Decoction',
    'Chicory',
    'Boiling Water',
    'Hot Milk',
    'Sugar',
    'Dabara Set',
    'Stainless Steel Filter',
    'Froth'
  ]
};

const globalIngredientPool = Array.from(
  new Set([
    ...defaultDishIngredients,
    ...Object.values(dishIngredientMap).flat()
  ])
);

const shuffleArray = (array) => {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const pickWrongOptions = (dishName, correctIngredient) => {
  const dishIngredients = dishIngredientMap[dishName] || defaultDishIngredients;
  const candidates = globalIngredientPool.filter(
    (ingredient) =>
      ingredient !== correctIngredient && !dishIngredients.includes(ingredient)
  );

  const pool = [...candidates];
  const wrongOptions = [];

  while (wrongOptions.length < 3 && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    wrongOptions.push(pool.splice(index, 1)[0]);
  }

  if (wrongOptions.length < 3) {
    const fallbackPool = defaultDishIngredients.filter(
      (ingredient) => ingredient !== correctIngredient && !wrongOptions.includes(ingredient)
    );
    wrongOptions.push(...fallbackPool.slice(0, 3 - wrongOptions.length));
  }

  return wrongOptions.slice(0, 3);
};

const createQuestionsForDish = (dishName = '') => {
  const baseIngredients = dishIngredientMap[dishName] || defaultDishIngredients;
  const ingredients = baseIngredients.slice(0, TOTAL_INGREDIENT_QUESTIONS);

  return ingredients.map((ingredient, index) => {
    const wrongOptions = pickWrongOptions(dishName, ingredient);
    const options = shuffleArray([ingredient, ...wrongOptions]);

    return {
      id: `${dishName}-${index}`,
      prompt: `Which ingredient keeps ${dishName} authentic?`,
      ingredient,
      options,
      correctAnswer: ingredient
    };
  });
};

const ConfettiCelebration = () => {
  const confettiPieces = useMemo(() => {
    const emojis = ['🎉', '🎊', '🥳', '🍽️', '✨', '🌟'];
    return Array.from({ length: 22 }, (_, index) => ({
      id: index,
      emoji: emojis[index % emojis.length],
      left: Math.random() * 100,
      delay: Math.random() * 1.4,
      duration: 3 + Math.random() * 2
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {confettiPieces.map((piece) => (
        <motion.span
          key={piece.id}
          className="absolute text-3xl md:text-4xl"
          style={{ left: `${piece.left}%`, top: '-10%' }}
          animate={{ y: ['-10%', '110%'], rotate: [0, 12, -12, 0] }}
          transition={{
            duration: piece.duration,
            repeat: Infinity,
            delay: piece.delay,
            ease: 'easeInOut'
          }}
        >
          {piece.emoji}
        </motion.span>
      ))}
    </div>
  );
};

export const PlayAndWinGameModal = ({ dish, onClose }) => {
  const [status, setStatus] = useState('playing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timer, setTimer] = useState(GAME_DURATION_SECONDS);
  const [failureReason, setFailureReason] = useState(null);
  const [selectedOption, setSelectedOption] = useState('');
  const timerRef = useRef(null);

  const questions = useMemo(
    () => createQuestionsForDish(dish?.name),
    [dish?.name]
  );

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length || TOTAL_INGREDIENT_QUESTIONS;
  const progressPercent = Math.max(0, (timer / GAME_DURATION_SECONDS) * 100);

  const resetGame = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStatus('playing');
    setCurrentIndex(0);
    setCorrectCount(0);
    setTimer(GAME_DURATION_SECONDS);
    setFailureReason(null);
    setSelectedOption('');
  };

  useEffect(() => {
    resetGame();
  }, [dish?.name]);

  useEffect(() => {
    if (status !== 'playing') {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return undefined;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setFailureReason('timeout');
          setStatus('timeout');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [status, dish?.name]);

  useEffect(() => {
    if (status === 'success' && typeof window !== 'undefined') {
      if (localStorage.getItem(FREE_FIRST_ORDER_KEY) !== 'true') {
        localStorage.setItem(FREE_FIRST_ORDER_KEY, 'true');
        window.dispatchEvent(new Event('free-first-order-awarded'));
      }
    }
  }, [status]);

  const handleOptionSelect = (option) => {
    if (status !== 'playing' || !currentQuestion) {
      return;
    }

    setSelectedOption(option);
    const isCorrect = option === currentQuestion.correctAnswer;

    if (!isCorrect) {
      setFailureReason('incorrect');
      setStatus('failed');
      return;
    }

    const newCount = correctCount + 1;
    setCorrectCount(newCount);

    if (newCount === totalQuestions) {
      setStatus('success');
      return;
    }

    setTimeout(() => {
      setSelectedOption('');
      setCurrentIndex((prev) => prev + 1);
    }, 250);
  };

  const failureTitle = failureReason === 'timeout' ? "Time's up!" : 'Almost there!';
  const failureMessage =
    failureReason === 'timeout'
      ? "Time's up! No worries, try another dish."
      : 'Almost there! Try again next time.';

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative w-full max-w-xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <div className="absolute top-4 right-4 z-10">
          <motion.button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-black/10 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/20 dark:hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            ✕
          </motion.button>
        </div>

        {status === 'success' && <ConfettiCelebration />}

        <div className="relative p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {dish?.name ? `${dish.name} Ingredient Blitz` : 'Ingredient Blitz'}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Answer all {totalQuestions} questions in {GAME_DURATION_SECONDS} seconds to unlock a free order!
              </p>
            </div>
            <div className="text-center">
              <span className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Time Left</span>
              <div className={`text-3xl font-black ${timer <= 5 ? 'text-red-500' : 'text-emerald-500'}`}>
                {timer}s
              </div>
            </div>
          </div>

          <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden mb-6">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"
              animate={{ width: `${progressPercent}%` }}
              transition={{ ease: 'linear', duration: 0.25 }}
            />
          </div>

          {status === 'playing' && currentQuestion && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>
                  Question {currentIndex + 1} / {totalQuestions}
                </span>
                <span>Correct: {correctCount}</span>
              </div>

              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-orange-900/20 p-6 rounded-2xl border border-purple-100 dark:border-purple-800"
              >
                <p className="text-lg font-semibold text-gray-800 dark:text-white leading-relaxed">
                  {currentQuestion.prompt}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOption === option;
                  const showAsCorrect =
                    (isSelected && option === currentQuestion.correctAnswer) ||
                    (status !== 'playing' && option === currentQuestion.correctAnswer);
                  const showAsWrong = isSelected && option !== currentQuestion.correctAnswer;

                  return (
                    <motion.button
                      key={option}
                      onClick={() => handleOptionSelect(option)}
                      className={`p-4 rounded-xl border-2 text-left font-semibold transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300 ${
                        showAsCorrect
                          ? 'border-emerald-500 bg-emerald-100/70 text-emerald-700'
                          : showAsWrong
                            ? 'border-red-500 bg-red-100/70 text-red-700'
                            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-purple-300'
                      }`}
                      whileHover={{ scale: status === 'playing' ? 1.02 : 1 }}
                      whileTap={{ scale: status === 'playing' ? 0.98 : 1 }}
                      disabled={status !== 'playing'}
                    >
                      {option}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {status === 'success' && (
            <motion.div
              className="relative text-center space-y-4 py-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-6xl">🎉</div>
              <h3 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                You've earned a 100% discount on your first order!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Amazing! All {totalQuestions} ingredients guessed correctly for {dish?.name} in record time.
              </p>
              <motion.button
                onClick={onClose}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continue Ordering
              </motion.button>
            </motion.div>
          )}

          {(status === 'failed' || status === 'timeout') && (
            <motion.div
              className="text-center space-y-4 py-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-6xl">⏳</div>
              <h3 className="text-2xl font-bold text-orange-500 dark:text-orange-300">
                {failureTitle}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{failureMessage}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <motion.button
                  onClick={resetGame}
                  className="px-6 py-3 rounded-full bg-purple-500 text-white font-semibold hover:bg-purple-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Play Again
                </motion.button>
                <motion.button
                  onClick={onClose}
                  className="px-6 py-3 rounded-full border-2 border-gray-300 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

PlayAndWinGameModal.propTypes = {
  dish: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

export default PlayAndWinGameModal;
