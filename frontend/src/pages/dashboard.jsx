import { useState } from 'react';

import { toast } from 'react-toastify';

import { API_ENDPOINT } from '../config/api';
import { AnalyseContainer } from './components/AnalyszeTextArea';
import { Details } from './components/Details';
import { DetectionContainer } from './components/DetectionContainer';
import { Header } from './components/Header';

export const Dashboard = () => {
  const [text, setText] = useState("");
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const submitEmail = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(`${API_ENDPOINT}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: text,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const err = new Error(result.message);
        throw err;
      }

      setData(result);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const input = e.target.value;
    setText(input);
  };

  return (
    <div className="">
      <Header />
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-3 py-3">
        <AnalyseContainer
          text={text}
          handleChange={handleChange}
          handleSubmit={submitEmail}
        />
        <DetectionContainer result={data} />
      </div>
      <Details />
    </div>
  );
};
