import Personal from './Personal';
import Residency from './Residency';
import BankVerification from './BankVerification';
import { StepProps } from '../../types/types';

const Step: React.FC<StepProps> = ({ activeStep, handleNext, handleBack }) => {
  switch (activeStep) {
    case 1:
    default:
      return <Personal handleNext={handleNext} />;
    case 2:
      return <Residency handleNext={handleNext} handleBack={handleBack} />;
    case 3:
      return (
        <BankVerification handleNext={handleNext} handleBack={handleBack} />
      );
  }
};

export default Step;
