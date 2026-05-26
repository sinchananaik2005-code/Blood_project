import React from "react";
import { NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "../../../styles/Layout.css";

const Sidebar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();

  return (
    <div
      className="p-3"
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "linear-gradient(180deg,  #8e24aa, #d92d2d, #d81b60)",
        color: "white",
        padding: "25px 15px",
      }}
    >
      <h4 className="mb-4">Menu</h4>
      <div className="d-flex flex-column gap-3">
        {/* ORGANISATION */}
        {user?.role === "organisation" && (
          <>
            <MenuItem
              to="/inventory"
              icon="fa-solid fa-warehouse"
              text="Inventory"
              active={location.pathname === "/inventory"}
            />

            <MenuItem
              to="/donor"
              icon="fa-solid fa-hand-holding-droplet"
              text="Donors"
              active={location.pathname === "/donor"}
            />

            <MenuItem
              to="/hospital-list"
              icon="fa-solid fa-hospital"
              text="Hospital List"
              active={location.pathname === "/hospital-list"}
            />
          </>
        )}
        {/* 
        {user?.role === "admin" && (
          <>
            <div
              className={`menu-item ${location.pathname === "/donor-list" && "active"}`}
            >
              <i className="fa-solid fa-warehouse"></i>
              <NavLink to="/donor-list">Donor List</NavLink>
            </div>
            <div
              className={`menu-item ${location.pathname === "/hospital-list" && "active"}`}
            >
              <i className="fa-solid fa-hand-holding-droplet"></i>
              <NavLink to="/hospital-list">Hospital List</NavLink>
            </div>
            <div
              className={`menu-item ${location.pathname === "/org-list" && "active"}`}
            >
              <i className="fa-sharp fa-regular fa-hospital"></i>
              <NavLink to="/org-list">Organisation List</NavLink>
            </div>
          </>
        )} */}
        {/* ADMIN */}
        {user?.role === "admin" && (
          <>
            <MenuItem
              to="/inventory"
              icon="fa-solid fa-warehouse"
              text="Inventory"
              active={location.pathname === "/inventory"}
            />
            {/* <MenuItem
              to="/analytics"
              icon="fa-solid fa-chart-line"
              text="Analytics"
              active={location.pathname === "/analytics"}
            /> */}
            <MenuItem
              to="/donor-list"
              icon="fa-solid fa-users"
              text="Donor List"
              active={location.pathname === "/donor-list"}
            />

            <MenuItem
              to="/hospital-list"
              icon="fa-solid fa-hospital"
              text="Hospital List"
              active={location.pathname === "/hospital-list"}
            />

            <MenuItem
              to="/org-list"
              icon="fa-solid fa-building"
              text="Organisation List"
              active={location.pathname === "/org-list"}
            />
          </>
        )}
        {/* DONOR & HOSPITAL
        {(user?.role === "donor" || user?.role === "hospital") && (
          <div
            className={`menu-item ${
              location.pathname === "/organisation" && "active"
            }`}
          >
            <i className="fa-sharp fa-thin fa-building-ngo"></i>
            <NavLink to="/organisation">Organisation</NavLink>
          </div>
        )} */}
        {/* DONOR/HOSPITAL */}
        {(user?.role === "donor" || user?.role === "hospital") && (
          <MenuItem
            to="/organisation"
            icon="fa-solid fa-building-ngo"
            text="Organisation"
            active={location.pathname === "/organisation"}
          />
        )}

        {/* {user?.role === "hospital" && (
          <div
            className={`menu-item ${
              location.pathname === "/consumer" && "active"
            }`}
          >
            <i className="fa-sharp fa-thin fa-building-ngo"></i>
            <NavLink to="/consumer">Consumer</NavLink>
          </div>
        )} */}
        {/* HOSPITAL */}
        {user?.role === "hospital" && (
          <MenuItem
            to="/analytics"
            icon="fa-solid fa-chart-line"
            text="Analytics"
            active={location.pathname === "/analytics"}
          />
        )}
        {/* {user?.role === "donor" && (
          <div
            className={`menu-item ${
              location.pathname === "/donation" && "active"
            }`}
          >
            <i className="fa-sharp fa-thin fa-building-ngo"></i>
            <NavLink to="/donation">Donation</NavLink>
          </div>
        )} */}
        {/* DONOR */}
        {user?.role === "donor" && (
          <MenuItem
            to="/donation"
            icon="fa-solid fa-heart-circle-plus"
            text="Donation"
            active={location.pathname === "/donation"}
          />
        )}
      </div>
    </div>
  );
};

const MenuItem = ({ to, icon, text, active }) => {
  return (
    <NavLink
      to={to}
      style={{
        textDecoration: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          padding: "14px 18px",
          borderRadius: "12px",
          background: active ? "#deada769" : "transparent",
          color: "white",
          transition: "0.3s",
          fontWeight: active ? "bold" : "500",
          backdropFilter: active ? "blur(10px)" : "",
        }}
      >
        <i className={icon}></i>
        <span>{text}</span>
      </div>
    </NavLink>
  );
};
export default Sidebar;
