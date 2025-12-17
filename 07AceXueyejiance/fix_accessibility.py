#!/usr/bin/env python3
# 为HTML文件中的所有单选按钮添加适当的label标签

import re

# 读取文件内容
file_path = '/Users/hh101/Desktop/2025HTML/Cursor/0411A-ing/07AceXueyejiance/07Ace_publish_assessment.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 定义正则表达式匹配单选按钮行
radio_pattern = r'<div class="option-item"><input type="radio" name="(question\d+)" value="([A-Z])">([A-Z] .+?)</div>'

# 替换函数，为每个单选按钮添加label标签
def add_label(match):
    name = match.group(1)
    value = match.group(2)
    option_text = match.group(3)
    
    # 创建唯一的id
    radio_id = f"{name}_{value}"
    
    # 构建带有label的新HTML结构
    new_html = f'<div class="option-item"><input type="radio" id="{radio_id}" name="{name}" value="{value}" title="{option_text}"><label for="{radio_id}">{option_text}</label></div>'
    return new_html

# 执行替换
modified_content = re.sub(radio_pattern, add_label, content)

# 保存修改后的内容
with open(file_path, 'w', encoding='utf-8') as f:
    f.write(modified_content)

print("已成功为所有单选按钮添加了label标签和title属性")