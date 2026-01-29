import React, { useEffect, useRef, useState } from "react";
import SearchInput from "../Components/SearchInput";
import Loader from "../Components/Loader";
import ErrorMessage from "../Components/ErrorMessage";
import UserCard from "../Components/UserCard";
import { useDebounce } from "../hooks/useDebounce";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const UserSearch = () => {
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const cache = useRef({});
    const abortController = useRef(null);


    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
    if (!debouncedSearch) {
    setUsers([]);
    return;
    }


    if (cache.current[debouncedSearch]) {
    setUsers(cache.current[debouncedSearch]);
    return;
    }


    abortController.current?.abort();
    abortController.current = new AbortController();


    setLoading(true);
    setError("");



    fetch(API_URL, { signal: abortController.current.signal })
    .then((res) => {
    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
    })
    .then((data) => {
    const filtered = data.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    cache.current[debouncedSearch] = filtered;
    setUsers(filtered);
    })
    .catch((err) => {
    if (err.name !== "AbortError") setError(err.message);
    })
    .finally(() => setLoading(false));
    }, [debouncedSearch]);

    return (
        <div className="container">
        <h1>User Search</h1>
        <SearchInput value={search} onChange={setSearch} />

            {loading && <Loader />}
            {error && <ErrorMessage message={error} />}


            {!loading && !error && users.length === 0 && debouncedSearch && (
            <p className="empty">No users found</p>
            )}

            <div className="grid">
                {users.map((user) => (
                <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
    };


export default UserSearch;