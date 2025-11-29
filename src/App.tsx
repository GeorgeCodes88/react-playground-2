function Button() {
  return <button>Click Me</button>
}
const user = { name: 'John', age: 30 }
const admin = { name: 'Admin', age: 40 }
let loggedIn = false
const products = [
  { title: 'Cabbage', id: 1, isFruit: false },
  { title: 'Garlic', id: 2, isFruit: false },
  { title: 'Apple', id: 3, isFruit: true },
];
// function anotherbutton(){}
// export { Button, anotherbutton }      ! named export you have to import with {} and the same name as the component
// export default Button                 ! when usuing default export you can import without {} and can rename it
// export default anotherbutton          ! there can be only one default export per file         // export anotherbutton
// export { Button as Btn }              ! named export with alias
// export Button                          ! normal export


function App() {
  const listItems = products.map(product =>
    <li
      key={product.id}
      style={{
        color: product.isFruit ? 'magenta' : 'darkgreen'
      }}
    >
      {product.title}
    </li>
  );

  return (
    <div className="App">
      <h1>React Playground</h1>
      <h2>{user.name}</h2>
      <h3>{user.age}</h3>
      <h2>{admin.name}</h2>
      <h3>{admin.age}</h3>

      <p>are you logged in?</p>
      {
        loggedIn ? <h2>yes you are logged in</h2> : <h2>no you are not logged in</h2>
      }
      <Button />
      {
        products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
        </div>
       ))
      }
      <ul>{listItems}</ul>
    </div>
  )
}

export default App
