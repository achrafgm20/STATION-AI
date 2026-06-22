'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { WizardData } from '../types';
import {
  generateUniqueIdeas,
  generateBusinessNames,
  transcribeAudio,
  clarifyPitch,
  generateBMCAndMarketStudy,
  generateLandingPageCode,
  deployLandingPage,
} from '../../actions/ai';
import { sendProjectEmail } from '../../actions/email';

export default function useWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showCompletionPopup, setShowCompletionPopup] = useState(false);
  const [visibleCitiesCount, setVisibleCitiesCount] = useState(8);
  const [data, setData] = useState<WizardData>({
    idea: '',
    location: '',
    clarification: null,
    strategy: null,
    uniquePoints: [],
    name: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const [editingBlock, setEditingBlock] = useState<string | null>(null);
  const [visibleBmcBoxes, setVisibleBmcBoxes] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);

  const [visibleCodeLength, setVisibleCodeLength] = useState(0);
  const [isTypingCode, setIsTypingCode] = useState(false);
  const codeEndRef = useRef<HTMLPreElement | null>(null);

  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [terminalComplete, setTerminalComplete] = useState(false);

  // Initialize from sessionStorage
  useEffect(() => {
    const savedData = sessionStorage.getItem('wizard_data');
    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to parse wizard_data', e);
      }
    } else {
      const savedIdea = sessionStorage.getItem('business_idea');
      if (savedIdea && !data.idea) {
        setData((prev) => ({ ...prev, idea: savedIdea }));
      }
    }

    const savedStep = sessionStorage.getItem('wizard_step');
    if (savedStep) {
      setStep(parseInt(savedStep, 10));
    }

    setIsInitialized(true);
  }, []);

  // Save to sessionStorage on change
  useEffect(() => {
    if (isInitialized) {
      sessionStorage.setItem('wizard_data', JSON.stringify(data));
    }
  }, [data, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      sessionStorage.setItem('wizard_step', step.toString());
    }
  }, [step, isInitialized]);

  // Auto-generate clarification on Step 2 (previously step 3)
  useEffect(() => {
    if (!isInitialized) return;

    if (step === 2 && data.idea.trim() && data.location.trim() && !isLoading) {
      const needsGeneration =
        !data.clarification ||
        data.lastIdea !== data.idea ||
        data.lastLocation !== data.location;
      if (needsGeneration) {
        const runClarification = async () => {
          setIsLoading(true);
          try {
            const clarified = await clarifyPitch(data.idea, data.location);
            setData((prev) => ({
              ...prev,
              clarification: clarified,
              lastIdea: prev.idea,
              lastLocation: prev.location,
            }));
          } catch (e) {
            console.error('Auto-clarification error:', e);
          } finally {
            setIsLoading(false);
          }
        };
        runClarification();
      }
    }
  }, [
    step,
    data.idea,
    data.location,
    data.clarification,
    data.lastIdea,
    data.lastLocation,
    isLoading,
    isInitialized,
  ]);

  // Auto-generate strategy on Step 3 (previously step 4)
  useEffect(() => {
    if (!isInitialized) return;

    if (
      step === 3 &&
      data.idea.trim() &&
      data.location.trim() &&
      data.clarification &&
      !isLoading
    ) {
      const problem = data.clarification.problem || '';
      const target = data.clarification.target || '';
      const solution = data.clarification.solution || '';
      const offer = data.clarification.offer || '';

      const inputsMatch =
        data.lastStrategyInputs &&
        data.lastStrategyInputs.idea === data.idea &&
        data.lastStrategyInputs.location === data.location &&
        data.lastStrategyInputs.problem === problem &&
        data.lastStrategyInputs.target === target &&
        data.lastStrategyInputs.solution === solution &&
        data.lastStrategyInputs.offer === offer;

      if (!data.strategy || !inputsMatch) {
        const runStrategy = async () => {
          setIsLoading(true);
          try {
            const generatedStrategy = await generateBMCAndMarketStudy(
              data.idea,
              data.location,
              problem,
              target,
              solution,
              offer
            );
            setData((prev) => ({
              ...prev,
              strategy: generatedStrategy,
              lastStrategyInputs: {
                idea: prev.idea,
                location: prev.location,
                problem,
                target,
                solution,
                offer,
              },
            }));
          } catch (e) {
            console.error('Auto-strategy generation error:', e);
          } finally {
            setIsLoading(false);
          }
        };
        runStrategy();
      }
    }
  }, [
    step,
    data.idea,
    data.location,
    data.clarification,
    data.strategy,
    data.lastStrategyInputs,
    isLoading,
    isInitialized,
  ]);

  // Auto-generate unique points on Step 5 (previously step 4)
  useEffect(() => {
    if (!isInitialized) return;

    if (step === 5 && data.idea.trim() && data.location.trim() && !isLoading) {
      const inputsMatch =
        data.lastUniquePointsInputs &&
        data.lastUniquePointsInputs.idea === data.idea &&
        data.lastUniquePointsInputs.location === data.location;

      if (aiSuggestions.length === 0 || !inputsMatch) {
        const runUniquePoints = async () => {
          setIsLoading(true);
          try {
            const ideas = await generateUniqueIdeas(data.idea, data.location);
            setAiSuggestions(ideas);
            setData((prev) => ({
              ...prev,
              lastUniquePointsInputs: {
                idea: prev.idea,
                location: prev.location,
              },
            }));
          } catch (e) {
            console.error('Auto-unique points generation error:', e);
          } finally {
            setIsLoading(false);
          }
        };
        runUniquePoints();
      }
    }
  }, [
    step,
    data.idea,
    data.location,
    data.lastUniquePointsInputs,
    aiSuggestions.length,
    isLoading,
    isInitialized,
  ]);

  // Auto-generate business names on Step 6 (previously step 5)
  useEffect(() => {
    if (!isInitialized) return;

    if (step === 6 && data.idea.trim() && data.location.trim() && !isLoading) {
      const inputsMatch =
        data.lastBusinessNamesInputs &&
        data.lastBusinessNamesInputs.idea === data.idea &&
        data.lastBusinessNamesInputs.location === data.location &&
        JSON.stringify(data.lastBusinessNamesInputs.uniquePoints) ===
          JSON.stringify(data.uniquePoints);

      if (aiSuggestions.length === 0 || !inputsMatch) {
        const runBusinessNames = async () => {
          setIsLoading(true);
          try {
            const names = await generateBusinessNames(
              data.idea,
              data.location,
              data.uniquePoints
            );
            setAiSuggestions(names);
            setData((prev) => ({
              ...prev,
              lastBusinessNamesInputs: {
                idea: prev.idea,
                location: prev.location,
                uniquePoints: [...prev.uniquePoints],
              },
            }));
          } catch (e) {
            console.error('Auto-business names generation error:', e);
          } finally {
            setIsLoading(false);
          }
        };
        runBusinessNames();
      }
    }
  }, [
    step,
    data.idea,
    data.location,
    data.uniquePoints,
    data.lastBusinessNamesInputs,
    aiSuggestions.length,
    isLoading,
    isInitialized,
  ]);

  // BMC box animation (previously step 4, now step 3)
  useEffect(() => {
    if (step === 3 && data.strategy) {
      setVisibleBmcBoxes(0);
      const interval = setInterval(() => {
        setVisibleBmcBoxes((prev) => {
          if (prev >= 9) {
            clearInterval(interval);
            return 9;
          }
          return prev + 1;
        });
      }, 600);
      return () => clearInterval(interval);
    }
  }, [step, data.strategy]);

  // Step 8 Live Code editor typing animation
  useEffect(() => {
    if (step === 8 && data.landingPageCode && !isTypingCode && visibleCodeLength === 0) {
      setIsTypingCode(true);
      const code = data.landingPageCode;
      let currentLength = 0;
      const stepSize = Math.max(10, Math.floor(code.length / 150));
      const interval = setInterval(() => {
        currentLength += stepSize;
        if (currentLength >= code.length) {
          currentLength = code.length;
          clearInterval(interval);
          setIsTypingCode(false);
        }
        setVisibleCodeLength(currentLength);
      }, 20);
      return () => clearInterval(interval);
    }
  }, [step, data.landingPageCode]);

  // Reset typing progress when code changes
  useEffect(() => {
    setVisibleCodeLength(0);
  }, [data.landingPageCode]);

  useEffect(() => {
    if (isTypingCode && codeEndRef.current) {
      codeEndRef.current.scrollTop = codeEndRef.current.scrollHeight;
    }
  }, [visibleCodeLength, isTypingCode]);

  // Step 9 deployment simulator
  useEffect(() => {
    if (step === 9 && data.landingPageCode && data.name && !data.deployedUrl && !isLoading) {
      const runDeployment = async () => {
        setIsLoading(true);
        setTerminalLines([
          `$ init-deploy --project "${data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}"`,
        ]);
        setTerminalComplete(false);

        try {
          const res = await deployLandingPage(data.name, data.landingPageCode || '');
          if (res.success && res.url) {
            
            // 1. Prepare clean data for base64 encoding (excluding cache fields and landingPageCode)
            const cleanReportData = {
              name: data.name,
              idea: data.idea,
              location: data.location,
              clarification: data.clarification,
              strategy: data.strategy,
              uniquePoints: data.uniquePoints,
              userProfile: data.userProfile,
              deployedUrl: res.url,
            };

            // 2. Perform synchronous POST to save report and get UUID
            let reportId = '';
            try {
              const reportRes = await fetch('/api/report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...cleanReportData, landingPageCode: data.landingPageCode }),
              });
              if (reportRes.ok) {
                const reportJson = await reportRes.json();
                reportId = reportJson.id;
              }
            } catch (apiError) {
              console.error('Failed to save report to server backup:', apiError);
            }

            // 3. Generate base64 URL
            let generatedReportUrl = '';
            let isBase64Valid = false;
            let deployHost = typeof window !== 'undefined' ? window.location.host : 'localhost:3000';
            try {
              const urlObj = new URL(res.url);
              deployHost = urlObj.host;
            } catch(e) {
              console.error('URL parse failed', e);
            }
            const protocol = deployHost.startsWith('localhost') || deployHost.startsWith('127.0.0.1') ? 'http' : 'https';

            try {
              const str = JSON.stringify(cleanReportData);
              const bytes = new TextEncoder().encode(str);
              const binString = String.fromCodePoint(...bytes);
              const base64 = btoa(binString).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
              
              // If the base64 string is within a safe QR code limit (e.g. 2200 characters), use it!
              if (base64.length <= 2200) {
                generatedReportUrl = `${protocol}://${deployHost}/report/${base64}`;
                isBase64Valid = true;
              }
            } catch (b64Error) {
              console.error('Failed to encode base64 report URL:', b64Error);
            }

            // 4. Fall back to UUID if base64 is too long or failed
            if (!isBase64Valid && reportId) {
              generatedReportUrl = `${protocol}://${deployHost}/report/${reportId}`;
            } else if (!generatedReportUrl && reportId) {
              generatedReportUrl = `${protocol}://${deployHost}/report/${reportId}`;
            } else if (!generatedReportUrl) {
              try {
                const str = JSON.stringify(cleanReportData);
                const bytes = new TextEncoder().encode(str);
                const binString = String.fromCodePoint(...bytes);
                const base64 = btoa(binString).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
                generatedReportUrl = `${protocol}://${deployHost}/report/${base64}`;
              } catch (e) {
                generatedReportUrl = res.url;
              }
            }

            setData((prev) => ({
              ...prev,
              deployedUrl: res.url,
              relativePath: res.relativePath,
              reportUrl: generatedReportUrl || undefined
            }));
          } else {
            console.error('Deployment action error:', res.error);
            setTerminalLines((prev) => [...prev, `$ Error: ${res.error}`]);
          }
        } catch (e) {
          console.error('Deployment error:', e);
          setTerminalLines((prev) => [
            ...prev,
            `$ Error: ${e instanceof Error ? e.message : String(e)}`,
          ]);
        } finally {
          setIsLoading(false);
        }
      };
      runDeployment();
    }
  }, [step, data.landingPageCode, data.name, data.deployedUrl]);

  useEffect(() => {
    if (step === 9 && data.deployedUrl) {
      const logs = [
        `$ resolving server assets... done`,
        `$ bundling tailwind config... done`,
        `$ uploading 1 html page to edge networks... done`,
        `$ verifying SSL domain binding... done`,
        `$ deployment success!`,
        `$ access url: ${data.deployedUrl}`,
      ];

      let index = 0;
      const interval = setInterval(() => {
        if (index < logs.length) {
          setTerminalLines((prev) => [...prev, logs[index]]);
          index++;
        } else {
          clearInterval(interval);
          setTerminalComplete(true);
        }
      }, 600);
      return () => clearInterval(interval);
    }
  }, [step, data.deployedUrl]);

  const handleGenerateProduct = async () => {
    setIsLoading(true);
    try {
      const problem = data.clarification?.problem || '';
      const target = data.clarification?.target || '';
      const solution = data.clarification?.solution || '';
      const offer = data.clarification?.offer || '';

      const code = await generateLandingPageCode(
        data.idea,
        data.location,
        problem,
        target,
        solution,
        offer,
        data.name,
        data.uniquePoints,
        data.userProfile?.whatsapp || ''
      );

      setData((prev) => ({
        ...prev,
        landingPageCode: code,
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = async () => {
    if (step === 1 && !data.location.trim()) return;

    if (step === 1) {
      if (
        data.clarification &&
        data.lastIdea === data.idea &&
        data.lastLocation === data.location
      ) {
        setStep(2);
        return;
      }
      setIsLoading(true);
      setStep(2);
      try {
        const clarified = await clarifyPitch(data.idea, data.location);
        setData((prev) => ({
          ...prev,
          clarification: clarified,
          lastIdea: prev.idea,
          lastLocation: prev.location,
        }));
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (step === 2) {
      const problem = data.clarification?.problem || '';
      const target = data.clarification?.target || '';
      const solution = data.clarification?.solution || '';
      const offer = data.clarification?.offer || '';

      const inputsMatch =
        data.lastStrategyInputs &&
        data.lastStrategyInputs.idea === data.idea &&
        data.lastStrategyInputs.location === data.location &&
        data.lastStrategyInputs.problem === problem &&
        data.lastStrategyInputs.target === target &&
        data.lastStrategyInputs.solution === solution &&
        data.lastStrategyInputs.offer === offer;

      if (data.strategy && inputsMatch) {
        setStep(3);
        return;
      }
      setIsLoading(true);
      setStep(3);
      try {
        const generatedStrategy = await generateBMCAndMarketStudy(
          data.idea,
          data.location,
          problem,
          target,
          solution,
          offer
        );
        setData((prev) => ({
          ...prev,
          strategy: generatedStrategy,
          lastStrategyInputs: {
            idea: prev.idea,
            location: prev.location,
            problem,
            target,
            solution,
            offer,
          },
        }));
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (step === 3) {
      setStep(4);
      return;
    }

    if (step === 4) {
      const inputsMatch =
        data.lastUniquePointsInputs &&
        data.lastUniquePointsInputs.idea === data.idea &&
        data.lastUniquePointsInputs.location === data.location;

      if (data.uniquePoints.length > 0 && aiSuggestions.length > 0 && inputsMatch) {
        setStep(5);
        return;
      }
      setIsLoading(true);
      setStep(5);
      try {
        const ideas = await generateUniqueIdeas(data.idea, data.location);
        setAiSuggestions(ideas);
        setData((prev) => ({
          ...prev,
          lastUniquePointsInputs: {
            idea: prev.idea,
            location: prev.location,
          },
        }));
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (step === 5) {
      const inputsMatch =
        data.lastBusinessNamesInputs &&
        data.lastBusinessNamesInputs.idea === data.idea &&
        data.lastBusinessNamesInputs.location === data.location &&
        JSON.stringify(data.lastBusinessNamesInputs.uniquePoints) ===
          JSON.stringify(data.uniquePoints);

      if (data.name && aiSuggestions.length > 0 && inputsMatch) {
        setStep(6);
        return;
      }
      setIsLoading(true);
      setStep(6);
      try {
        const names = await generateBusinessNames(
          data.idea,
          data.location,
          data.uniquePoints
        );
        setAiSuggestions(names);
        setData((prev) => ({
          ...prev,
          lastBusinessNamesInputs: {
            idea: prev.idea,
            location: prev.location,
            uniquePoints: [...prev.uniquePoints],
          },
        }));
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (step === 6) {
      setStep(7);
      return;
    }

    if (step === 7) {
      setStep(8);
      return;
    }

    if (step === 8) {
      setStep(9);
      return;
    }

    if (step === 9) {
      console.log('Final Data:', data);
      setIsLoading(true);
      try {
        await sendProjectEmail(data);
      } catch (e) {
        console.error('Failed to send incubation email:', e);
      } finally {
        setIsLoading(false);
      }
      setShowCompletionPopup(true);
      return;
    }

    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
      setAiSuggestions([]);
    } else {
      router.push('/');
    }
  };

  const toggleRecording = async () => {
    if (recording) {
      mediaRecorderRef.current?.stop();
      setRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          const formData = new FormData();
          formData.append('file', audioBlob, 'recording.webm');

          setIsLoading(true);
          try {
            const transcript = await transcribeAudio(formData);
            setData((prev) => ({ ...prev, idea: prev.idea + ' ' + transcript }));
          } catch (error) {
            console.error('Transcription failed:', error);
            alert('Échec de la transcription audio.');
          } finally {
            setIsLoading(false);
            stream.getTracks().forEach((track) => track.stop());
          }
        };

        mediaRecorder.start();
        setRecording(true);
      } catch (error) {
        console.error('Mic access denied:', error);
        alert("L'accès au microphone est requis pour cette fonctionnalité.");
      }
    }
  };



  const handleFetchUniquePointsSuggestions = async () => {
    setIsLoading(true);
    try {
      const ideas = await generateUniqueIdeas(data.idea, data.location);
      setAiSuggestions(ideas);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFetchBusinessNamesSuggestions = async () => {
    setIsLoading(true);
    try {
      const names = await generateBusinessNames(
        data.idea,
        data.location,
        data.uniquePoints
      );
      setAiSuggestions(names);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };


  const incrementCitiesCount = () => {
    setVisibleCitiesCount((prev) => Math.min(prev + 8, 30)); // 30 cities in MOROCCO_CITIES
  };

  const updateIdea = (idea: string) => {
    setData((prev) => ({ ...prev, idea }));
  };

  const updateLocation = (location: string) => {
    setData((prev) => ({ ...prev, location }));
  };

  const updateName = (name: string) => {
    setData((prev) => ({ ...prev, name }));
  };

  const addUniquePoint = (point: string) => {
    setData((prev) => {
      if (prev.uniquePoints.includes(point)) return prev;
      return {
        ...prev,
        uniquePoints: [...prev.uniquePoints, point],
      };
    });
  };

  const removeUniquePoint = (point: string) => {
    setData((prev) => ({
      ...prev,
      uniquePoints: prev.uniquePoints.filter((p) => p !== point),
    }));
  };

  const updateClarification = (
    key: 'problem' | 'target' | 'solution' | 'offer',
    value: string
  ) => {
    setData((prev) => ({
      ...prev,
      clarification: {
        ...(prev.clarification || { problem: '', target: '', solution: '', offer: '' }),
        [key]: value,
      },
    }));
  };

  const updateUserProfile = (profile: Partial<NonNullable<WizardData['userProfile']>>) => {
    setData((prev) => ({
      ...prev,
      userProfile: {
        ...(prev.userProfile || {
          fullName: '',
          email: '',
          whatsapp: '',
          status: '',
          referral: '',
          expectation: [],
        }),
        ...profile,
      },
    }));
  };

  const updateFinancialPlan = (fields: Partial<NonNullable<WizardData['strategy']>['financialPlan']>) => {
    setData((prev) => {
      if (!prev.strategy) return prev;
      return {
        ...prev,
        strategy: {
          ...prev.strategy,
          financialPlan: {
            ...prev.strategy.financialPlan,
            ...fields
          }
        }
      };
    });
  };

  const updateMarketingStrategy = (fields: Partial<NonNullable<WizardData['strategy']>['marketingStrategy']>) => {
    setData((prev) => {
      if (!prev.strategy) return prev;
      return {
        ...prev,
        strategy: {
          ...prev.strategy,
          marketingStrategy: {
            ...prev.strategy.marketingStrategy,
            ...fields
          }
        }
      };
    });
  };

  return {
    step,
    visibleCitiesCount,
    data,
    isLoading,
    aiSuggestions,
    recording,
    editingBlock,
    visibleBmcBoxes,
    visibleCodeLength,
    isTypingCode,
    codeEndRef,
    terminalLines,
    terminalComplete,
    isInitialized,

    showCompletionPopup,
    setShowCompletionPopup,

    handleNext,
    handleBack,
    toggleRecording,
    handleGenerateProduct,
    handleFetchUniquePointsSuggestions,
    handleFetchBusinessNamesSuggestions,
    incrementCitiesCount,
    updateIdea,
    updateLocation,
    updateName,
    addUniquePoint,
    removeUniquePoint,
    updateClarification,
    updateUserProfile,
    updateFinancialPlan,
    updateMarketingStrategy,
    setEditingBlock,
  };
}
