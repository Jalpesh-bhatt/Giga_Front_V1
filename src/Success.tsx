import { useParams } from 'react-router-dom';

const SuccessPage = () => {
  const { paymentId } = useParams();
  return <div>Payment Successful! ID: {paymentId}</div>;
};

export default SuccessPage