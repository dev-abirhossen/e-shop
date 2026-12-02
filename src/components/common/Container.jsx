const Container = ({ children, className = '', maxWidth = 'max-w-7xl' }) => {
    return <div className={`mx-auto  ${maxWidth} ${className}`}>{children}</div>
}

export default Container