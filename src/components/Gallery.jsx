import Profile from "./Profile";
 
 function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile 
        name="Abdulkarim A."
        picture="https://i.imgur.com/1bX5QH6.jpg"
      />

      <Profile 
        name="Afanga"
        picture="https://i.imgur.com/MK3eW3As.jpg"
      />

       {/* <Profile 
        name="Johnson"
      /> */}
    </section>
  );
}

export default Gallery;
