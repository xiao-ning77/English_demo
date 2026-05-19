import maasService from './services/maasService'

async function testMaasApi() {
  console.log('=== 华为云MaaS API配置测试 ===\n')
  
  console.log('配置信息：')
  console.log('- API URL:', process.env.MAAS_API_URL)
  console.log('- Model ID:', process.env.MAAS_MODEL_ID)
  console.log('- API Key:', process.env.MAAS_API_KEY?.substring(0, 20) + '...\n')

  try {
    console.log('正在测试生成听力题目...\n')
    const listeningResult = await maasService.generateListeningQuestion({
      questionType: 'PHOTO_DESCRIPTION',
      difficulty: 'INTERMEDIATE',
      count: 1
    })
    console.log('✅ 听力题目生成成功！')
    console.log(JSON.stringify(listeningResult, null, 2))
    console.log()

    console.log('正在测试生成阅读题目...\n')
    const readingResult = await maasService.generateReadingQuestion({
      questionType: 'SINGLE_BLANK',
      difficulty: 'INTERMEDIATE',
      count: 1
    })
    console.log('✅ 阅读题目生成成功！')
    console.log(JSON.stringify(readingResult, null, 2))
    console.log()

    console.log('=== 测试完成 ===')
    console.log('华为云MaaS API配置正确，可以正常使用！')
  } catch (error: any) {
    console.error('❌ 测试失败！')
    console.error('错误信息:', error.message)
    if (error.response) {
      console.error('响应状态:', error.response.status)
      console.error('响应数据:', error.response.data)
    }
    process.exit(1)
  }
}

testMaasApi()
