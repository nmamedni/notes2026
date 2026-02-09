const info = (...params) => {
  if (process.env.NODE_ENV !== 'test') {
    console.log('Log: ', ...params)
  }
}

const error = (...params) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error('Log: ', ...params)
  }
}

module.exports = { info, error }