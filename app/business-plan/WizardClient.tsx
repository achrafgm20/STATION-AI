'use client';

import { ChevronLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';


import useWizard from './hooks/useWizard';
import Step2Location from './components/Step2Location';
import Step3Clarification from './components/Step3Clarification';
import Step4Strategy from './components/Step4Strategy';
import Step5ProjectDetails from './components/Step5ProjectDetails';
import Step5UniquePoints from './components/Step5UniquePoints';
import Step6Name from './components/Step6Name';
import Step8UserProfile from './components/Step8UserProfile';
import Step9LiveCoding from './components/Step9LiveCoding';
import Step10MiseEnLigne from './components/Step10MiseEnLigne';
import PrintableReport from './components/PrintableReport';
import MentorVideoHelper from './components/MentorVideoHelper';
import { isValidMoroccanPhone } from './constants';

export default function WizardClient() {
  const {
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
    showCompletionPopup,
    setShowCompletionPopup,

    handleNext,
    handleBack,
    handleGenerateProduct,
    handleFetchUniquePointsSuggestions,
    handleFetchBusinessNamesSuggestions,
    incrementCitiesCount,
    updateLocation,
    updateName,
    addUniquePoint,
    removeUniquePoint,
    updateClarification,
    updateUserProfile,
    updateFinancialPlan,
    updateMarketingStrategy,
    setEditingBlock,
  } = useWizard();

  const handleFinishAndHome = () => {
    sessionStorage.removeItem('wizard_data');
    sessionStorage.removeItem('wizard_step');
    setShowCompletionPopup(false);
    window.location.href = '/';
  };

  const isNextDisabled =
    isLoading ||
    (step === 1 && !data.location.trim()) ||
    (step === 6 && !data.name.trim()) ||
    (step === 7 &&
      (!data.userProfile?.fullName?.trim() ||
        !data.userProfile?.email?.trim() ||
        !data.userProfile?.whatsapp?.trim() ||
        !isValidMoroccanPhone(data.userProfile.whatsapp) ||
        !data.userProfile?.status ||
        !data.userProfile?.referral)) ||
    (step === 8 && (!data.landingPageCode || isTypingCode)) ||
    (step === 9 && !terminalComplete);


  const renderStepIndicator = () => {
    return (
      <div className="flex justify-center gap-2 mb-8">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => (
          <div
            key={s}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              s === step
                ? 'w-6 bg-primary-orange'
                : s < step
                ? 'w-2 bg-primary-orange/40'
                : 'w-2 bg-white/10'
            }`}
          />
        ))}
      </div>
    );
  };

  const renderActiveStep = () => {
    switch (step) {
      case 1:
        return (
          <Step2Location
            location={data.location}
            onChangeLocation={updateLocation}
            onNext={handleNext}
            visibleCitiesCount={visibleCitiesCount}
            onIncrementCities={incrementCitiesCount}
            onInputInteraction={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('expand-mentor-video'));
              }
            }}
          />
        );
      case 2:
        return (
          <Step3Clarification
            isLoading={isLoading}
            clarification={data.clarification}
            editingBlock={editingBlock}
            onSetEditingBlock={setEditingBlock}
            onUpdateClarification={updateClarification}
          />
        );
      case 3:
        return (
          <Step4Strategy
            isLoading={isLoading}
            strategy={data.strategy}
            visibleBmcBoxes={visibleBmcBoxes}
            location={data.location}
          />
        );
      case 4:
        return (
          <Step5ProjectDetails
            strategy={data.strategy}
            onUpdateFinancialPlan={updateFinancialPlan}
            onUpdateMarketingStrategy={updateMarketingStrategy}
          />
        );
      case 5:
        return (
          <Step5UniquePoints
            uniquePoints={data.uniquePoints}
            onAddUniquePoint={addUniquePoint}
            onRemoveUniquePoint={removeUniquePoint}
            aiSuggestions={aiSuggestions}
            onFetchSuggestions={handleFetchUniquePointsSuggestions}
            isLoading={isLoading}
          />
        );
      case 6:
        return (
          <Step6Name
            name={data.name}
            onChangeName={updateName}
            aiSuggestions={aiSuggestions}
            onFetchSuggestions={handleFetchBusinessNamesSuggestions}
            isLoading={isLoading}
          />
        );
      case 7:
        return (
          <Step8UserProfile
            userProfile={data.userProfile}
            onUpdateProfile={updateUserProfile}
          />
        );
      case 8:
        return (
          <Step9LiveCoding
            landingPageCode={data.landingPageCode}
            onGenerateProduct={handleGenerateProduct}
            name={data.name}
            isLoading={isLoading}
            isTypingCode={isTypingCode}
            visibleCodeLength={visibleCodeLength}
            codeEndRef={codeEndRef}
          />
        );
      case 9:
        return (
          <Step10MiseEnLigne
            terminalLines={terminalLines}
            terminalComplete={terminalComplete}
            deployedUrl={data.deployedUrl}
            reportUrl={data.reportUrl}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="print:hidden min-h-screen flex flex-col relative overflow-hidden bg-black">
        {/* Background Decorative Videos */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
          {/* Top-Left Video Shape */}
          <div className="absolute -top-32 -left-32 w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full overflow-hidden blur-[8px] opacity-25 border border-white/5 animate-float-slow">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-105"
            >
              <source src="/make_a_new_form_like_this.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/15" />
          </div>

          {/* Bottom-Right Video Shape */}
          <div className="absolute -bottom-32 -right-32 w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full overflow-hidden blur-[8px] opacity-25 border border-white/5 animate-float-medium">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-105"
            >
              <source src="/make_a_new_form_like_this.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/15" />
          </div>
        </div>

        {/* Header */}
        <header className="flex items-center justify-between py-4 px-6 sm:px-8 w-full border-b border-gray-100/0 mb-8 sm:mb-12 relative z-10">
          <div className="w-20">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="p-2 -ml-2 text-white/50 hover:text-white rounded-md hover:bg-white/5 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
          </div>
          <Link
            href="/"
            className="flex items-center justify-center gap-2.5 text-base sm:text-lg font-bold text-white no-underline hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <img src="/logo.png" alt="Incubateur Logo" className="h-7 w-auto object-contain" />
            <span className="font-sans text-sm sm:text-base tracking-normal text-white">L'Incubateur Express</span>
            <span className="text-primary-orange font-mono text-xs sm:text-sm lowercase">x</span>
            <img src="/Orange_logo.svg" alt="Orange Logo" className="h-5 w-auto rounded-[3px] ml-0.5" />
          </Link>
          <div className="w-20" />
        </header>
 
        {/* Content area */}
        <div
          className={`flex-1 flex flex-col mx-auto w-full px-4 transition-all duration-500 relative z-10 ${
            step === 3 || step === 8
              ? 'max-w-[85rem]'
              : step === 2 || step === 4 || step === 7 || step === 9
              ? 'max-w-4xl'
              : 'max-w-2xl'
          }`}
        >
          <div className="flex-1 flex flex-col justify-center w-full relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="w-full flex-grow flex flex-col justify-center"
              >
                {renderActiveStep()}
              </motion.div>
            </AnimatePresence>
          </div>
 
          <div className="w-full max-w-md mx-auto mt-8 mb-auto">
            <button
              type="button"
              onClick={handleNext}
              disabled={isNextDisabled}
              className="group relative w-full h-12 inline-flex items-center justify-center overflow-hidden rounded-md bg-white text-black hover:bg-white/90 disabled:bg-white/5 disabled:text-white/20 disabled:border-white/5 border border-transparent font-medium transition-all duration-300 disabled:cursor-not-allowed cursor-pointer shadow-md font-sans"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <div className="mr-0 w-0 -translate-x-[100%] opacity-0 transition-all duration-200 group-hover:mr-1 group-hover:w-5 group-hover:translate-x-0 group-hover:opacity-100 flex items-center justify-center">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
                      <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span>
                    {step === 9 ? 'Envoyer par e-mail & Terminer' : step === 8 ? 'Mettre en ligne' : step === 7 ? 'Déployer' : 'Suivant'}
                  </span>
                </>
              )}
            </button>
          </div>
 
          {/* Footer actions */}
          <div className="mt-8 pt-8 pb-8 flex flex-col items-center">
            {renderStepIndicator()}
 
            <p className="text-xs text-text-secondary mt-6 flex items-center gap-1">
              Privé & sécurisé. Consultez notre{' '}
              <a href="#" className="underline hover:text-white transition-colors">
                politique de confidentialité
              </a>
              .
            </p>
          </div>
        </div>
      </div>
 
      {/* Hidden printable report layout */}
      <PrintableReport data={data} />

      {/* Floating Mentor Video Guide */}
      <MentorVideoHelper step={step} />
 
      {/* Completion Modal */}
      {showCompletionPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-md w-full text-center shadow-2xl relative overflow-hidden">
            {/* Top decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-primary-orange blur-md" />
            
            {/* Celebration icon */}
            <div className="mx-auto w-16 h-16 bg-primary-orange/20 text-primary-orange rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
              </svg>
            </div>
 
            <h3 className="text-2xl font-bold text-white mb-3">Félicitations !</h3>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Votre projet est maintenant incubé avec succès. Votre site internet est en ligne et un récapitulatif détaillé a été envoyé à votre adresse e-mail.
            </p>
 
            <button
              onClick={handleFinishAndHome}
              className="w-full py-3 px-6 bg-white text-black hover:bg-white/95 font-semibold rounded-md transition-all shadow-md"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      )}
    </>
  );
}

