import { useEffect, useRef, useState } from 'react'
import './App.css'
import { supabase } from './controller/supabase-client';

function validateForm(todo) {
  return {
    isValidate: Boolean(todo.title) && Boolean(todo.description) && Boolean(todo.created_at),
    errors: {
      title: !todo.title,
      description: !todo.description,
      created_at: !todo.created_at
    }
  }
}

function App() {

  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState({title: "", description: "", created_at: ""});
  const [error, setError] = useState(null);
  const [formSwitch, setFormSwitch] = useState(false);
  const [user, setUser] = useState({email: "", password: ""});
  const [session, setSession] = useState(null);
  const [file, setFile] = useState(null);
  const dialogRef = useRef();

  const submitHandler = async (e) => {
    e.preventDefault();
    const { isValidate, errors } = validateForm(newTodo);

    if(isValidate) {
      try {

        let imageFileUrl = null;
        if(file) {
          imageFileUrl = await storeImageAndGetURL(file);
        }

        // TODO IS READY TO ADD IN DB
        const { data, error } = await supabase.from("todos").insert({ ...newTodo, email: session.user.email, image_url: imageFileUrl}).select().single();
        if(error) throw error
  
        // FINALLY RESET THE FORM
        // fetchTodos();
        // setTodos(prev => [...prev, data]);
        console.log("Data from DB: ", data)
        e.target.reset();
        setFile(null);
        setNewTodo({ title: "", description: "", created_at: "" });
        return;
      } catch(error) {
        console.log("Error while adding record");
        setError(error.message);
      }
    }

    if(errors) {
      setError("Something wrong with file values");
    }
  }

  const storeImageAndGetURL = async (image) => {
    const sanitizedName = image.name.replace(/[^a-z0-9.]/gi, '-').replace(/-+/g, '-');
    const filePath = `$${sanitizedName}-${Date.now()}`;
    try {
      const {data: uploadData, error: uploadError} = await supabase.storage.from("images-bucket").upload(filePath, image);
      if (uploadError) throw uploadError;

      // GET IMAGE URL
      const {data: downloadData, error: downloadError} = await supabase.storage.from("images-bucket").getPublicUrl(filePath);
      if (downloadError) throw downloadError;
      return downloadData.publicUrl;
    } catch(error) {
      console.log("Error while uploading file", error.message);
      setError(error.message);
    }
  }

  const fileUploadHandle = (e) => {
    if(e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  }

  const deleteHandler = async (id) => {
    try {
      const {data, error} = await supabase.from("todos").delete().eq("id", id);
      if(error) throw error
      fetchTodos();
    } catch(error) {
      console.log("Error: ", error)
      setError(error.message)
    }
  }

  const editHandler = async (id) => {
    try {
      const {data, error} = await supabase.from("todos").select("*").eq("id", id).single();
      if(error) throw error;
      setNewTodo(data);
      dialogRef.current.showModal();
    } catch(error) {
      console.log("Error while fetching single record", error.message);
      setError(error.message);
    }
  }

  const updateHandler = async (e, id) => {
    e.preventDefault();
    try {
      const {data, error} = await supabase.from("todos").update(newTodo).eq("id", id);
      if(error) throw error;
      fetchTodos();
      dialogRef.current.close();
    } catch(error) {
      console.log("Error while Updating", error.message);
      setError(error.message);
    }
  }

  const fetchTodos = async () => {
    try {
      const { data, error } = await supabase.from("todos").select("*").order("created_at", {ascending: true});
      if (error) throw error;
      setTodos(data);
    } catch(error) {
      console.log("Error while fetching", error.message);
      setError(error.message);
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    const channel = supabase.channel("todos-channel").on("postgres_changes", {event: "INSERT", schema: "public", table: "todos"}, (payload) => {
      setTodos(prev => prev ? [...prev, payload.new] : [payload.new])
    }).subscribe(status => console.log(status))

    return () => {
      supabase.removeChannel(channel);
    }
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setError("");
    }, 3000);

    return () => {
      clearTimeout(timeout)
    }
  }, [error]);

  const getUserSession = async () => {
    try {
      const {data, error} = await supabase.auth.getSession();
      if(error) throw error;
      setSession(data.session);
      console.log(data);
    } catch(error) {
      console.log("Error getting session", error.message);
      setError(error.message);
    }
  }

  useEffect(() => {
    getUserSession();

    const {data: listener} = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      listener.subscription.unsubscribe();
    }
  }, []) 

  const loginHandler = async (e) => {
    e.preventDefault();
    try {
      if(formSwitch) {
        // signup here 
        const {data, error: signUpError} = await supabase.auth.signUp({
          email: user.email,
          password: user.password
        });
        if (signUpError) throw signUpError;
        console.log(data)
      } else {
        // login here
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: user.email,
          password: user.password
        });
        if (signInError) throw signInError;
        console.log(data.session)
        setSession(data.session);
      }
    } catch(error) {
      console.log("Error while Login User", error.message);
      setError(error.message);
    }
  }

  const logoutHandler = async (e) => {
    await supabase.auth.signOut();
  }

 
  return (
    <section>
      <h1 className='heading color_light'>TODOS + SUPABASE</h1>
      {error && <p className="color_highlight" style={{paddingBottom: error ? '20px': '0px' }}>{error}</p> }


      {session ? 
        (
          <>
            <button onClick={logoutHandler} className="primary color_highlight border_highlight">Logout</button> <br />
            <div className="card page_width">
              <h2 className='subheading color_dim padding_small text_uppercase'>Add todos</h2>
              <form onSubmit={submitHandler}>
                <input className='color_light' type="text" name='title' placeholder='Enter title...' onChange={(e) => setNewTodo((prev) => ({...prev, title: e.target.value}))} />
                <input className='color_light' type="text" name='description' placeholder='Enter description...' onChange={(e) => setNewTodo((prev) => ({ ...prev, description: e.target.value }))} />
                <input className='color_light' type="datetime-local" name="createdat" placeholder='Choose date...' onChange={(e) => setNewTodo((prev) => ({ ...prev, created_at: e.target.value }))} />
                <input className='color_light' type="file" name="file" onChange={fileUploadHandle} />
                <button type='submit' className='primary color_highlight'>Save Todo</button>
              </form>
            </div>

            <div className="card page_width todos_grid">
              { todos?.length ? (
                todos.map(todo => (
                  <div key={todo.id} className="stripe">
                    {todo.image_url && <img src={todo.image_url} />}
                    <h3 className='color_light text_uppercase'>{todo.title}</h3>
                    <p className='color_dim'>{todo.description}</p>
                    <span className='color_dim'><strong>Craated at:</strong> {todo.created_at}</span>
                    <div className="todo_actions">
                      <button className="primary color_light" onClick={() => editHandler(todo.id)}>Edit</button>
                      <button className="primary color_highlight border_highlight" onClick={() => deleteHandler(todo.id)}>Delete</button>
                    </div>
                  </div>
                ))
              ): (
                <p className='color_dim'>No todos to fetch...</p>
              ) }
            </div>
            <dialog className='dialog card page_width' ref={dialogRef}>
              <form onSubmit={(e) => updateHandler(e, newTodo.id)}>
                <input className='color_light' value={newTodo.title || ''} type="text" name='title' placeholder='Enter title...' onChange={(e) => setNewTodo((prev) => ({ ...prev, title: e.target.value }))} />
                <input className='color_light' value={newTodo.description || ''} type="text" name='description' placeholder='Enter description...' onChange={(e) => setNewTodo((prev) => ({ ...prev, description: e.target.value }))} />
                <input className='color_light' value={newTodo.created_at || ''} type="datetime-local" name="createdat" placeholder='Choose date...' onChange={(e) => setNewTodo((prev) => ({ ...prev, created_at: e.target.value }))} />
                <button type='submit' className='primary color_highlight'>Update Todo</button>
              </form>
            </dialog>
          </>
        ): (
          <div className="card page_width">
            <div className="buttons_action">
              <button onClick={() => setFormSwitch(false)} className={`primary ${formSwitch ? 'color_light' : 'color_highlight'}`}>Log In</button>
              <button onClick={() => setFormSwitch(true)} className={`primary ${formSwitch ? 'color_highlight' : 'color_light'}`}>Sign Up</button>
            </div>
            <form onSubmit={loginHandler}>
              <input className='color_light' type="email" name="email" placeholder='johndoe@gmail.com' onChange={(e) => setUser(old => ({...old, email: e.target.value}))} />
              <input className='color_light' type="password" name="password" placeholder='Enter your password' onChange={(e) => setUser(old => ({ ...old, password: e.target.value }))} />
              <button type='submit' className='primary color_light'>
                {formSwitch ? 
                  'Signup': 'Login'
                }
              </button>
            </form>
          </div>
        )
      }

       

    </section>
  )
}

export default App
