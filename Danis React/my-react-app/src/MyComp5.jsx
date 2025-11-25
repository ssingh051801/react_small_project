import { useParams} from 'react-router-dom'

function MyComp5(props) {
    let parmas= useParams();
  return (
    <>
    <hr color='green' /> 
    <h1 align='center'>Componet - 5</h1>
    <hr color='green' /> 
    <h3>welcome { props.name}</h3>
    </>
    
  )
}

export default MyComp5;