import { useEffect } from 'react';
import { Card, Button, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Footer from './FrontPage/Footer.tsx';

const plans = [
  {
    name: 'Premium',
    price: '40₹/day',
    features: [
      'Name', 'Address', 'Mobile Number / Alternate Numbers', 'Email',
      'Location', 'Images(store)', 'Social Media Handles', 'Websitemaking', 'Membership'
    ],
    color: '#E5E4E2',
    marginTop: '0px'
  },
  {
    name: 'Diamond',
    price: '35₹/day',
    features: [
      'Name', 'Address', 'Mobile Number / Alternate Numbers', 'Email',
      'Location', 'Images(store)', 'Social Media Handles', 'Website'
    ],
    color: '#FFD700',
    marginTop: '20px'
  },
  {
    name: 'Platinium',
    price: '25₹/day',
    features: [
      'Name', 'Address', 'Mobile Number / Alternate Numbers', 'Email',
      'Location', 'Images(store)', 'Social Media Handles'
    ],
    color: '#FFD700',
    marginTop: '40px'
  },
  {
    name: 'Gold',
    price: '15₹/day',
    features: [
      'Name', 'Address', 'Mobile Number / Alternate Numbers', 'Email',
      'Location', 'Images(store)'
    ],
    color: '#FFD700',
    marginTop: '65px'
  },
  {
    name: 'Silver',
    price: '5₹/day',
    features: ['Name', 'Address', 'Mobile Number / Alternate Numbers','Email'],
    color: '#FFD700',
    marginTop: '110px'
  },
  {
    name: 'Classic',
    price: '2₹/day',
    features: ['Name & Address','Mobile Number'],
    color: '#C0C0C0',
    marginTop: '145px'
  },
];

const AddListingPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const userName = localStorage.getItem('userName');
    if (!userName) {
      navigate('/login');
    }
  }, [navigate]);

  // Helper to check if a plan includes social media icons
  const shouldShowIcons = (planName: string) =>
    ['Premium', 'Diamond', 'Platinium'].includes(planName);

  return (
    <>
      <div className="add-listing-page" style={{ backgroundColor: '#fff0e6', minHeight: '100vh', padding: '50px 0' }}>
        <Container>
          <h2 className="text-center mb-5" style={{ color: '#57252D' }}>Choose Your Listing Package</h2>
          <Row>
            {plans.map((plan, idx) => (
              <Col md={2} key={idx} className="mb-4">
                <Card className="package-card text-center shadow" style={{ borderColor: plan.color, marginTop: plan.marginTop }}>
                  <Card.Body>
                    <Card.Title style={{ color: '#57252D', fontSize: '1.8rem' }}>{plan.name}</Card.Title>
                    <h3 style={{ color: '#FF8C00' }}>{plan.price}</h3>

                    <ul className="list-unstyled my-3">
                      {plan.features.map((f, i) => (
                        <li key={i} className="mb-2">
                          <i className="fa fa-check text-success"></i> {f}
                          {/* Display icons directly under "Social Media Handles" */}
                          {f === 'Social Media Handles' && shouldShowIcons(plan.name) && (
                            <div className="mt-2 d-flex justify-content-center gap-3" style={{ fontSize: '1.4rem', color: '#57252D' }}>
                              <i className="fab fa-facebook-f"></i>
                              <i className="fab fa-instagram"></i>
                              <i className="fab fa-threads"></i>
                              <i className="fab fa-linkedin-in"></i>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant="outline-warning"
                      onClick={() => navigate(`/form/${plan.name.toLowerCase()}`, { state: plan })}
                    >
                      Select Plan
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default AddListingPage;
