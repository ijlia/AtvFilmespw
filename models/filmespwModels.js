import conexao from '../database/conexao.js';

class listarTarefas{
  static async listar(){
    const con = conexao();
    try{
      const sql = 'SECT * FROM filmes'; 
      const [linhas] = await con.execute(sql);
      return linhas; //retorna a lista (tabela filmes)
    } catch (e) {
      console.log(e); //mensagem de erro 
    } finally {
      (await con).end(); //fecha a conexao
    }
  }
}

class listaPorId {
  static async listar (){
    const con = conexao();
    try{
      const sql = 'SELECT * FROM filmes WHERE id = ?';
      const [linhas] = (await con).execute(sql);
      return linhas;
    } catch (e) {
      console.log(e);
    } finally {
      await con.end();
    }
  }
}