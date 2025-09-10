import './App.css'
import TodoItem from './component/TodoItem.jsx';
import { useState } from 'react';

const mockdata = [
  { id: 0, content: "코딩 공부하기" },
  { id: 1, content: "프로젝트 제작하기" },
  { id: 2, content: "기능사 실기 공부하기" },
  { id: 3, content: "세탁하기" },
];

function App() {
  const parsedData = JSON.parse(localStorage.getItem("todos"));

  const [todos, setTodos] = useState([parsedData || []]);
  const [content, setContent] = useState("");

  localStorage.setItem("todos", JSON.stringify(todos))


  const onCreate = () => {
    if (content === "") {
      return;
    }
    setTodos((todos) => [...todos, { id: Date.now(), content: content }])
    setContent(""); //추가버튼클릭시 내용 비어있으면 입력 X
  }
  //Date.now() 1970년 1월 1일 0시 0분을 기준으로 현재까지 시간을 ms로 바꾼 숫자

  const onEnter = (e) => {
    if (e.key === "Enter") { //엔터키 입력시 실행
      onCreate();
    }
  }

  const onDel = (targetID) => {
    setTodos((todos) => todos.filter((item) => item.id !== targetID))
  }

  return (
    <>
      <div id="wrap">
        <div className="inner">
          <h1>MY Todo List</h1>

          <div className="add">
            <input onKeyDown={onEnter} value={content} onChange={(event) => { setContent(event.target.value) }} type="text" placeholder='할일을 입력하세요!' />
            <button onClick={(onCreate)}>추가</button>
          </div>{/* /.add */}

          <div className="list">
            {todos.map(({ id, content }) => {
              return <TodoItem onDel={onDel} key={id} id={id} content={content}></TodoItem>
            })}
          </div>{/* /.list */}

        </div>
      </div>
    </>
  )
}

export default App
