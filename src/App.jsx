import Nav from "./components/Nav/Nav";
import image from './assets/logo.png';
import Cover from "./components/Cover/Cover";
import Content from "./components/Content/Content";
import Footer from "./components/Footer/Footer";
function App(){
  let products=[
    {
      id:1,
      image:'./product1.png',
      title:'lorem lorem lorem lorem lorem',
      price:'$ 50,99',
    },
    {
      id:2,
      image:'./product2.png',
      title:'lorem lorem lorem lorem lorem',
      price:'$ 45,75',
    },
    {
      id:3,
      image:'./product3.png',
      title:'lorem lorem lorem lorem lorem',
      price:'$ 85,50',
    },
  ]
  const icons=[
    {
      id:1,
      icon:'./icon1.png',
      title:'free shipping method',
    },
    {
      id:2,
      icon:'./icon2.png',
      title:'secure payment system',
    },
    {
      id:3,
      icon:'./icon3.png',
      title:'secure payment system',
    },
  ]
  return(
    <>
    <Nav image={image}/>
    <Cover />
    <Content products={products}/>
    <Footer icons={icons}/>
    </>
  );
}
export default App;
