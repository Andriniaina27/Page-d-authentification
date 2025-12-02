import { motion } from 'motion/react';

const codeLines = [
  'print("Bonjour, Bienvenue sur la page d\'authentification")',
  'const authenticate = async (user, password) => {',
  '  const token = await generateToken(user);',
  '  return { success: true, token };',
  '};',
  'function connectUser(credentials) {',
  '  if (validateCredentials(credentials)) {',
  '    return redirectToDashboard();',
  '  }',
  '}',
  'import { useAuth } from "./hooks/useAuth";',
  'export default function SecureRoute() {',
  '  const { isAuthenticated } = useAuth();',
  '  return isAuthenticated ? <Dashboard /> : <Login />;',
  '}',
  'const hashPassword = (pwd) => bcrypt.hash(pwd, 10);',
  'console.log("Système de connexion sécurisé actif");',
  'def verify_token(token):',
  '    return jwt.decode(token, SECRET_KEY)',
  'class AuthenticationService:',
  '    def __init__(self):',
  '        self.users = []',
];

export function CodeAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      {/* Column 1 */}
      <motion.div
        className="absolute left-0 top-0 space-y-4 whitespace-nowrap"
        animate={{
          y: [0, -2000],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...codeLines, ...codeLines, ...codeLines].map((line, index) => (
          <div
            key={`col1-${index}`}
            className="text-cyan-400/60 font-mono px-4"
          >
            {line}
          </div>
        ))}
      </motion.div>

      {/* Column 2 */}
      <motion.div
        className="absolute left-1/4 top-0 space-y-4 whitespace-nowrap"
        animate={{
          y: [-1000, -3000],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...codeLines, ...codeLines, ...codeLines].map((line, index) => (
          <div
            key={`col2-${index}`}
            className="text-blue-400/40 font-mono px-4"
          >
            {line}
          </div>
        ))}
      </motion.div>

      {/* Column 3 */}
      <motion.div
        className="absolute left-1/2 top-0 space-y-4 whitespace-nowrap"
        animate={{
          y: [0, -2000],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...codeLines, ...codeLines, ...codeLines].map((line, index) => (
          <div
            key={`col3-${index}`}
            className="text-purple-400/30 font-mono px-4"
          >
            {line}
          </div>
        ))}
      </motion.div>

      {/* Column 4 */}
      <motion.div
        className="absolute left-3/4 top-0 space-y-4 whitespace-nowrap"
        animate={{
          y: [-500, -2500],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...codeLines, ...codeLines, ...codeLines].map((line, index) => (
          <div
            key={`col4-${index}`}
            className="text-teal-400/50 font-mono px-4"
          >
            {line}
          </div>
        ))}
      </motion.div>

      {/* Gradient Overlay for fade effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-transparent to-gray-900 pointer-events-none" />
    </div>
  );
}
