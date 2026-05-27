import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import redeimg from './assets/rede.png'
import PostContainer from './Components/PostContainer'
import { db } from './firebase'
import { collection, doc, getDocs, addDoc, deleteDoc } from 'firebase/firestore'

function App() {
  const [count, setCount] = useState(0)
  const [ModalCriarPosts, setModalCriarPosts] = useState(false)
  const [posts, setPosts] = useState([])
  const [tituloPost, setTituloPost] = useState('')
  const [conteudoPost, setConteudoPost] = useState('')

  useEffect(() => {
    getPosts()
  }, [])

  async function getPosts() {
    const snapshot = await getDocs(collection(db, "posts"));
    const postsData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));
    setPosts(postsData);
  }

  async function salvarPost() {
    if (!tituloPost || !conteudoPost) {
      alert("Preencha todos os campos!");
      return;
    }

    await addDoc(collection(db, "posts"), {
      titulo: tituloPost,
      conteudo: conteudoPost,
      data: new Date()
    })

    alert("Post Criado!")
    setModalCriarPosts(false)
    setTituloPost('')
    setConteudoPost('')
    getPosts()
  }

  async function excluirPost(id) {
    const confirmar = window.confirm("Tem certeza que deseja excluir este post?");
    if (confirmar) {
      await deleteDoc(doc(db, "posts", id));
      alert("Post excluído!");
      getPosts();
    }
  }

  return (
    <div className='pageContainer flex-center'>
        {/* div com titulo */}
        <div className='header flex-center'>
          <img src={redeimg} style={{height:80, width:80}} alt="Logo"></img>
          <h1>Atividade - Rede social</h1>
        </div>

        {/* Div com o botao de post */}
        <div className='postDiv flex-center'>
            <div className='botaoPost flex-center' onClick={() => setModalCriarPosts(!ModalCriarPosts)}>
              <p>post</p> 
            </div>
        </div>

        {/* Container dos posts */}
        <div className='postsContainer flex-center'>
          {
            posts.length > 0 &&
            posts.map((post) => {
              const dataFormatada = post.data?.seconds 
                ? new Date(post.data.seconds * 1000).toLocaleDateString('pt-BR') 
                : "Sem data";

              return (
                <PostContainer 
                  key={post.id} 
                  id={post.id}
                  titulo={post.titulo} 
                  conteudo={post.conteudo} 
                  data={dataFormatada}
                  onDelete={excluirPost}
                />
              )
            }) 
          }
        </div>

        {/* MODAL DE CRIAR UM POST */}
        {
          ModalCriarPosts &&
          <div className='modalWrapper flex-center'>
            <div className='modalContent flex-center'>

              <div className='botaoFechar' onClick={() => setModalCriarPosts(false)}>x</div>

                <h1>Faça um post</h1>

                <input placeholder='Titulo' value={tituloPost} onChange={(e) => setTituloPost(e.target.value)}/>
                <input placeholder='Conteudo' value={conteudoPost} onChange={(e) => setConteudoPost(e.target.value)}/>

                <div className='botaoPost flex-center' onClick={salvarPost}>
                  Criar
                </div>
            </div>
          </div> 
        }
    </div>
  )
}

export default App