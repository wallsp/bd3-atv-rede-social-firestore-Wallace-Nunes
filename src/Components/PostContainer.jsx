import '../App.css'




function PostContainer({ id, titulo, conteudo, data, onDelete }) {
  return (
    <div className="postCard">
      <h2 className="titulo">{titulo}</h2>
      <p className="conteudo">{conteudo}</p>
      <p className="data">{data}</p>
      
      {/* Botão de excluir inserido aqui */}
      <button className="botaoExcluir" onClick={() => onDelete(id)}>
        Excluir
      </button>
    </div>
  );
}

export default PostContainer;