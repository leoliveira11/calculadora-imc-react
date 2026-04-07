import { useState } from 'react'

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = () => {
    const alturaNumero = parseFloat(altura);
    const pesoNumero = parseFloat(peso);

    const resultado = pesoNumero / (alturaNumero * alturaNumero);
    setImc(resultado.toFixed(2));
  


  if (resultado < 18.35) {
    setClassificacao('Abaixo do peso');
  } else if (resultado < 25) {
    setClassificacao('Peso normal');
  } else if (resultado < 30) {
    setClassificacao('Sobrepeso');
  } else {
    setClassificacao('Obesidade');
  }
};

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto' }}>
      <h2>Calculadora de IMC</h2>

      <input type="number" placeholder="Altura (ex: 1.75" value={altura} onChange={(e) => setAltura(e.target.value)} />
      
      <input type="number" placeholder="Peso (ex: 70)" value={peso} onChange={(e) => setPeso(e.target.value)} />

      <button onClick={calcularIMC}>Calcular</button>

      {imc && (
        <div>
          <h3>IMC: {imc}</h3>
          <p>{classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App;
