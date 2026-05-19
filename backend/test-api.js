async function testAPI() {
  try {
    const response = await fetch('http://localhost:8080/api/v1/questions/listening', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        questionType: 'PHOTO_DESCRIPTION',
        difficulty: 'beginner',
        count: 1
      })
    })
    
    const data = await response.json()
    console.log('✅ API测试成功!')
    console.log(JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('❌ API测试失败:', error.message)
  }
}

testAPI()
