import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ message = 'No tasks yet', action }) => {
  return (
    <div className="empty-state">
      <FiInbox className="empty-state-icon" />
      <p>{message}</p>
      {action && <button className="btn btn-primary" onClick={action}>{action.label}</button>}
    </div>
  );
};

export default EmptyState;
