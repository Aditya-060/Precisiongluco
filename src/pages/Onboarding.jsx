import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileForm from '../components/onboarding/ProfileForm';
import LifestyleForm from '../components/onboarding/LifestyleForm';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else {
      navigate('/path-selection');
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  return (
    <div className="glass-container" style={{ justifyContent: 'center' }}>
       <div className="onboarding-wrapper">
         {step === 1 ? (
           <ProfileForm onNext={handleNext} />
         ) : (
           <LifestyleForm onBack={handleBack} onNext={handleNext} />
         )}
       </div>
    </div>
  );
}
