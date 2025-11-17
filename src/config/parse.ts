import Parse from 'parse'

// Initialize Parse
const initParse = () => {
  Parse.initialize(
    import.meta.env.VITE_PARSE_APP_ID || '',
    import.meta.env.VITE_PARSE_JS_KEY || ''
  )
  
  Parse.serverURL = import.meta.env.VITE_PARSE_SERVER_URL || 'http://localhost:1337/parse'
  
  console.log('✅ Parse initialized')
}

initParse()

export default Parse