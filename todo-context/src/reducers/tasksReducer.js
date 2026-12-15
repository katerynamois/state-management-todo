export function tasksReducer(state, action) {
    switch (action.type) {
        case 'added': {
            return {
                ...state,
                [action.category]: [
                    ...(state[action.category] || []),
                    {
                        id: action.id,
                        text: action.text,
                        completed: false,
                        category: action.category
                    }
                ]
            };
        }
        case 'changed': {
            return {
                ...state,
                [action.category]: state[action.category].map((task) => 
                    task.id === action.task.id ? action.task : task
                ),
            };
        }
        case 'deleted': {
            return {
                ...state,
                [action.category]: state[action.category].filter((task) => task.id !== action.id),
            };
        }
      default: {
        throw Error('Unknown action: ' + action.type);
    }
  }
}  
