function Hello(props) {
    return <h1>Hello {props.title}</h1>
}

const domContainer = document.querySelector("#react-inner");
const root = ReactDOM.createRoot(domContainer);

root.render(<Hello title='Ukraine'/>);