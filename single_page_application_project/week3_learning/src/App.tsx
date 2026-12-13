
import './App.css'

function App() {
  return (
    <div style={{backgroundColor : 'lightblue', height : '100vh'}}>
      <div style={{display : 'flex', justifyContent : 'center', padding : 20, gap : 10}}>
        <div>
           <div>
          <PostComponent />
          <br />
          </div>
          <div>
            <PostComponent />
            <br />
          </div>
          <div>
            <PostComponent />
            <br />
          </div>
        </div>

      </div>
      
    </div>
  )
}

const style = {
width : 400,
backgroundColor : 'white',
borderRadius : 10,
borderColor : 'gray',
borderWidth : 1,
padding : 20,
}

function PostComponent() {
  return <div style={style}>
      <div style={{display : 'flex', gap : 10, marginBottom : 10}}>
        <img src="./assets/hero.png" style={{
          width : 20,
          height : 20,
          borderRadius : 20
        }} />
        <div style={{fontSize : 10 , marginLeft : 10}} >
          <b>
            Goutam Raj
          </b>
          <div>
            1003232 Followers
          </div>
          <div>
            11m
          </div>
      </div>
      </div>
      <div>
        We are now practicing ReactJS and learning about components, props, and state. This is a simple post component that displays user information and a post message.
      </div>
    </div>
}

export default App
