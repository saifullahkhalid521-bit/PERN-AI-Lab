import {PracticeApp , BrokenComponent , StyledBox , ProfileCard2 , MapOne , Condition , StandAloneCompo} from "./practice/week-09-jsx-components/PracticeApp";

import {Heading , Avatar , Badge, DetailCard, DaysList, Counter, ColorBoxes , ProductTag , FruitList , StudentList , Maping ,ProgressBar} from "./practice/week-09-jsx-components/pracWeek9";

import { WeatherCard } from "./practice/week-09-jsx-components/prac-compo/09-weather-card";
import { ProfileStats } from "./practice/week-09-jsx-components/prac-compo/10-profile-stats";

function App() {
  return (
    <>
    <PracticeApp/>
    <StyledBox/>
    <BrokenComponent/>
    <ProfileCard2/>
    <MapOne/>
    <Condition/>
    <StandAloneCompo/>

    {/* <Heading text = "Welcome to React" size={32}/>
    <Avatar imageUrl = "https://picsum.photos/seed/picsum/200/300"  name = "Dog Face" />
    <Badge label = "new" color = "red" />
    <Badge label = "Default"  />
    <DetailCard title="Test Card" description="This is a test description for the detail card." />
    <DaysList />
    <Counter />
    <ColorBoxes />
    <ProductTag productName = "Mobile" price = "23000"/>
    <FruitList/>
    <StudentList/>
    <Maping/>
      <WeatherCard city="Karachi" temperature={32} condition="Sunny" />
      <WeatherCard city="Islamabad" temperature={22} condition="Cloudy" />
      <ProfileStats username="saif_khalid" posts={42} followers={1250} following={89} /> */}
      <ProgressBar/>

      <ProgressBar value={65} />

      {/* Custom max value (e.g., 45 out of 60 lessons or ₹1,500 out of ₹2,000 target) */}
      <ProgressBar value={45} max={60} color="#16a34a" />

      {/* Clean bar without the "Progress" + "%" header */}
      <ProgressBar value={80} />
    </>
  );
}
export default App;