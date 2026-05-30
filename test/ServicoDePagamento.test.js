import assert from 'assert';
import ServicoDePagamento from '../src/ServicoDePagamento.js';
describe('ServicoDePagamento', function() {
  let servico;
  beforeEach(function() {
    servico = new ServicoDePagamento();
  });

  it('deve realizar pagamento e classificar como "cara" se valor > 100', function() {
    servico.pagar('2026-1005-9012', 'Rosa SA', 150.0);
    const ultimo = servico.consultarUltimoPagamento();
    assert.deepStrictEqual(ultimo, {
      codigoBarras: '2026-1005-9012',
      empresa: 'Rosa SA',
      valor: 150.0,
      categoria: 'cara'
    });
  });

  it('deve realizar pagamento e classificar como "padrão" se valor <= 100', function() {
    servico.pagar('2026-1004-2109', 'Vermelho Ltda', 99.99);
    const ultimo = servico.consultarUltimoPagamento();
    assert.deepStrictEqual(ultimo, {
      codigoBarras: '2026-1004-2109',
      empresa: 'Vermelho Ltda',
      valor: 99.99,
      categoria: 'padrão'
    });
  });

  it('deve retornar null se não houver pagamentos', function() {
    assert.strictEqual(servico.consultarUltimoPagamento(), null);
  });
});
