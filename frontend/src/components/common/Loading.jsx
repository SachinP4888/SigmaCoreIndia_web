function Loading({ error }) {
    return (
        <div className="page-status" role="status">
            {error || "Loading..."}
        </div>
    );
}

export default Loading;
