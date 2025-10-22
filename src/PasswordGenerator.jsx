import React, { useState } from 'react';

const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [useLetters, setUseLetters] = useState(true);
  const [useDigits, setUseDigits] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const generatePassword = () => {
    let characters = '';
    if (useLetters) characters += 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useDigits) characters += '0123456789';
    if (useSymbols) characters += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    if (!characters) {
      setError('Error: No character set selected!');
      setPassword('');
      return;
    }
    if (length <= 0) {
      setError('Password length must be a positive integer.');
      setPassword('');
      return;
    }
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setPassword(result);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generatePassword();
  };

  return (
    <div className="container">
      <h1>Welcome to the Advanced Password Generator</h1>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit} id="passwordForm">
        <label htmlFor="length">Password length:</label>
        <input
          type="number"
          id="length"
          name="length"
          min="1"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          required
        />
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="use_letters"
              checked={useLetters}
              onChange={() => setUseLetters(!useLetters)}
            /> Include Letters
          </label>
          <label>
            <input
              type="checkbox"
              name="use_digits"
              checked={useDigits}
              onChange={() => setUseDigits(!useDigits)}
            /> Include Digits
          </label>
          <label>
            <input
              type="checkbox"
              name="use_symbols"
              checked={useSymbols}
              onChange={() => setUseSymbols(!useSymbols)}
            /> Include Symbols
          </label>
        </div>
        <button type="submit">Generate Password</button>
      </form>
      {password && (
        <div className="password-result">
          <h2>Your Generated Password is:</h2>
          <p>{password}</p>
        </div>
      )}
    </div>
  );
};

export default PasswordGenerator;
