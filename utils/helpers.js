export const applyDrag = (arr, dragResult) => {
  const { removedIndex, addedIndex, payload } = dragResult
  if (removedIndex === null && addedIndex === null) return arr

  const result = [...arr]
  let itemToAdd = payload

  if (removedIndex !== null) {
    itemToAdd = result.splice(removedIndex, 1)[0]
  }

  if (addedIndex !== null) {
    result.splice(addedIndex, 0, itemToAdd)
  }

  return result
}

export const generateItems = (count, creator) => {
  const result = []
  for (let i = 0; i < count; i++) {
    result.push(creator(i))
  }
  return result
}

//------------VISIBILITY-------------------------
export const checkVisibility = (widgetOrder, widgetName) => {
  let filteredData = widgetOrder.filter(function (item) {
    if (item.name == widgetName) {
      return item
    }
  })
  return filteredData[0] ? filteredData[0].visible : null
}

//----------------TODAYS DATE TO DISPLAY DATA FOR TODAY-----------------
export const todaysDate = () => {
  const date = new Date()
  let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
  return result
}
//-----------FULL NAME FOR DAY---------------------
export const dayName = (day) => {
  let name
  if (day == 'Mon') {
    name = 'Monday'
  }
  if (day == 'Tue') {
    name = 'Tuesday'
  }
  if (day == 'Wed') {
    name = 'Wednesday'
  }
  if (day == 'Thu') {
    name = 'Thursday'
  }
  if (day == 'Fri') {
    name = 'Friday'
  }
  if (day == 'Sat') {
    name = 'Saturday'
  }
  if (day == 'Sun') {
    name = 'Sunday'
  }
  return name
}

export const uploadMediaFiles = async (store, files) => {
    let response = [];
    const payload = new FormData();
    try {
        if (files.length > 0) {
            files.forEach(file => payload.append('media[]', file));
            response = await store.dispatch('tvpage/mediaUpload', payload);
        }
        return response;
    } catch (error) {
        throw error;
    }
}
