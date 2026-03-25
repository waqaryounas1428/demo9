import { Col, Container, Row } from 'react-bootstrap'
import './App.css'
import CreateTaskUI from './demo05/createtaskui'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function App() {

  return (
    <>
      <Container fluid className='mt-3'  >
        <Row className='mb-3' >
          <Col className='col-4' >
            <CreateTaskUI />
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default App
