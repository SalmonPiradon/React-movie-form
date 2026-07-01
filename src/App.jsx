import Form from "./components/Form";
import FormResult from "./components/FromResult";
import { useState } from "react";
import { validateForm } from "./utils/validateForm";

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState(null);
  const [errors, setErrors] = useState({});

  const handleSubmit = (values) => {
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setFormData(values);
    setIsSubmitted(true);
  };

  const handleRestart = () => {
    setIsSubmitted(false);
    setFormData(null);
    setErrors({});
  };

  const handleReset = () => {
    setErrors({});
  };

  return (
    <>
      {isSubmitted ? (
        <FormResult data={formData} onRestart={handleRestart} />
      ) : (
        <Form
          onSubmit={handleSubmit}
          onReset={handleReset}
          errors={errors}
        />
      )}
    </>
  );
}

export default App;
