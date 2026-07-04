import "./UserPage.css";
import { useState } from "react";
import usersData from "./users";

import {
  FaSearch,
  FaPlus,
  FaEllipsisH,
  FaSortAmountDown,
  FaUserCircle,
} from "react-icons/fa";

function UserPage() {
  const [users, setUsers] = useState(usersData);
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? { ...user, active: !user.active }
          : user
      )
    );
  };

  const toggleCheck = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? { ...user, checked: !user.checked }
          : user
      )
    );
  };

  const selectedUsers = users.filter((u) => u.checked);
  

  return (
    <div className="container">

      <div className="top-bar">

        <h1>All Users</h1>

        <button className="add-btn">
          <FaPlus />
          Add new user
        </button>

      </div>

      <div className="card">

        <div className="tabs">

          <div className="left-tabs">
            <span className="active-tab">All (34)</span>
            <span>Admin (2)</span>
            <span>Product manager (14)</span>
            <span>Order manager (10)</span>
          </div>

          <div className="right-tabs">

            <div className="search-box">
              <FaSearch />
              <input type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)} />
            </div>

            <button className="sort-btn">
              Sort by
              <FaSortAmountDown />
            </button>

          </div>

        </div>

        <div className="selected-row">

          <span>{selectedUsers.length} selected</span>

          <button className="delete-btn">
            Delete User
          </button>

        </div>

        <table>

          <tbody>

            {users.map((user) => (

              <tr key={user.id}>

                <td width="50">

                  <input
                    type="checkbox"
                    checked={user.checked}
                    onChange={() => toggleCheck(user.id)}
                  />

                </td>

                <td className="name-cell">

                  <FaUserCircle className="avatar" />

                  <span>{user.name}</span>

                </td>

                <td>{user.role}</td>

                <td>{user.email}</td>

                <td>{user.phone}</td>

                <td>

                  <label className="switch">

                    <input
                      type="checkbox"
                      checked={user.active}
                      onChange={() => toggleStatus(user.id)}
                    />

                    <span className="slider"></span>

                  </label>

                  <span className="status">
                    {user.active ? "Active" : "Inactive"}
                  </span>

                </td>

                <td>

                  <div className="menu-container">

                    <FaEllipsisH
                      className="dots"
                      onClick={() =>
                        setOpenMenu(openMenu === user.id ? null : user.id)
                      }
                    />

                    {openMenu === user.id && (
                      <div className="dropdown-menu">

                        <div className="menu-item">View</div>

                        <div className="menu-item">Edit</div>

                        <div className="menu-item">Delete</div>

                      </div>
                    )}

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <div className="footer">

          <span>Showing 1 of 20 Results</span>

          <div className="pagination">

            <button>{"<"}</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>4</button>
            <button>5</button>
            <button>{">"}</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default UserPage;