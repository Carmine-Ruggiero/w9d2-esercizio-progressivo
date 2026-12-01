import './App.css';
import { Container, Row, Col } from 'react-bootstrap';
{
	/* import del components */
}
import Regards from './components/Regards';
import Footer from './components/fixedComponents/Footer';
import Header from './components/fixedComponents/Header';

function App() {
	return (
		<>
			<Header />
			<Container as='main'>
				<Row className='g-4'>
					<Col md={6}>
						<Regards
							userName='Pippo'
							bookList={['Il nome della rosa', 'Novecento']}
						/>
					</Col>
					<Col md={6}>
						<Regards />
					</Col>
				</Row>
			</Container>
			<Footer />
		</>
	);
}

export default App;
