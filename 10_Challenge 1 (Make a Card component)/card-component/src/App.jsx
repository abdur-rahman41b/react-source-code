import Card from "./components/Card";
import user from "./assets/user.json";

function App() {


  return (
    <>
      <div className="h-full w-full mx-auto grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center align-items-center gap-5 bg-amber-600 py-5">

        {user.map((item) => {
            return (
              <Card
                key={item.id}
                name={item.name}
                role={item.role}
                img={item.img}
                like={item.like}
                comment={item.comment}
                share={item.share}
              />
            )
        })}
      </div>
    </>
  );
}

export default App
