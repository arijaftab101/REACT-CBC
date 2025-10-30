import { Fragment, Component } from 'react';

import Users from './Users';
import classes from './UserFinder.module.css';
import UsersContext from '../store/users-context';
import ErrorBoundary from './ErrorBoundary.jsx';


class UserFinder extends Component{
  static contextType=UsersContext;
  constructor(){
    super();
    this.state={
      filteredUsers:DUMMY_USERS,
      searchTerm:''
    }
  }

  componentDidMount(){
    this.setState({filteredUsers:this.context.users})
  }

  componentDidUpdate(prevProps,prevState){
    if(prevState.searchTerm!==this.state.searchTerm)
    {
      this.setState({filteredUsers:DUMMY_USERS.filter((user) => user.name.includes(this.state.searchTerm))});
    }
    
  }

  searchChangeHandler(event){
    this.setState({
      searchTerm:event.target.value
    })
  }

  render(){
    return (
    <Fragment>
      <div className={classes.finder}>
        <input type='search' onChange={this.searchChangeHandler.bind(this)} />
      </div>
      <ErrorBoundary>
        <Users users={this.state.filteredUsers} />
      </ErrorBoundary>
      
    </Fragment>
  );
  }

}

// const UserFinder = () => {
//   const [filteredUsers, setFilteredUsers] = useState(DUMMY_USERS);
//   const [searchTerm, setSearchTerm] = useState('');

//   useEffect(() => {
//     setFilteredUsers(
      
//     );
//   }, [searchTerm]);

//   const searchChangeHandler = (event) => {
//     setSearchTerm(event.target.value);
//   };

  
// };

export default UserFinder;