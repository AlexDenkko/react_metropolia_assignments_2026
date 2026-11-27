import {useState} from 'react';

const useForm = (callback, initState) => {
  const [inputs, setInputs] = useState(initState);
  const handleSubmit = (event) => {
    event?.preventDefault();
    return callback(inputs);
  };
  const handleInputChange = (event) => {
    const {name, value} = event.target;
    setInputs((previous) => ({...previous, [name]: value}));
  };
  return {inputs, handleSubmit, handleInputChange};
};

export default useForm;
