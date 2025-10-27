const BadNotification = ({ message }) => {
  if (message === null) {
    return null
  }

  return <div className="baderror">{message}</div>
}

export default BadNotification