import {Counter , Counter2 ,SecretMessage , GreetingBox , ColorChanger , FixedCounter , DoubleCounter ,AgeCounter , ToggleTheme , ShoppingCart ,ScoreTracker , StepCounter , NotificationBell , TempConverter , StepCounter2 ,QuickNote} from "./practice/week-10/01useState"

import {NameInput , MultipleInputs ,TargerAlert , EmailInput , PasswordChecker ,  UserProfileForm , UserProfile} from "./practice/week-10/02-formHandling"

import {LightSwitch, PasswordStrengthMeter, NotesList, TabMenu, VisibilityToggle} from "./practice/week-10/pracWeek10"

import {MyForm , FormOne , NameSubmit , EmailSubmission , AgeSubmission , ContactForm , RegistrationForm , TodoForm} from "./practice/week-10/03-form_submission"

import {RegistrationFormValidation , ValidatedLogin , SimpleAgeCheck , UsernameCheck , PasswordMatch} from "./practice/week-10/04-fom_validation"

function App () {
  return (
    <div>
      <Counter/>
      <Counter2/>
      <SecretMessage/>
      <GreetingBox/>
      <ColorChanger/>
      <FixedCounter/>
      <DoubleCounter/>
      <AgeCounter/>
      <ToggleTheme/>
      <ShoppingCart/>
      <ScoreTracker/>
      <StepCounter/>
      <NotificationBell/>
      <TempConverter/>
      <StepCounter2/>
      <QuickNote/>

    {/* useState. */}

      <NameInput/>
      <MultipleInputs/>
      <TargerAlert/>
      <EmailInput/>
      <PasswordChecker/>
      < UserProfileForm/>
      <UserProfile/>

    {/* formHandling */}

      <LightSwitch/>
      <PasswordStrengthMeter/>
      <NotesList/>
      <TabMenu/>
      <VisibilityToggle/>

    {/* pracWeek */}

      <MyForm/>
      <FormOne/>
      <NameSubmit/>
      <EmailSubmission/>
      <AgeSubmission/>
      <ContactForm/>
      <RegistrationForm/>
      <TodoForm/>

    {/* form_submission */}

      <RegistrationFormValidation />
      <ValidatedLogin/>
      <SimpleAgeCheck/>
      <UsernameCheck/>
      <PasswordMatch/>
      
    </div>
  )
}
export default App;
