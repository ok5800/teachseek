#!/usr/bin/env python3
# -*- coding: utf-8 -*-

# 使用更简单直接的方法添加单选按钮

with open('/Users/hh101/Desktop/2025HTML/Cursor/0411A-ing/07AceXueyejiance/07Ace_publish_assessment.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 直接替换所有选项，按行处理
lines = content.split('\n')
updated_lines = []
question_num = 0

for line in lines:
    # 检查是否是新题目的开始
    if '<div class="question-item">' in line:
        question_num += 1
    
    # 检查是否是选项行
    if '<div class="option-item">' in line and '</div>' in line:
        # 提取选项内容
        start = line.find('>') + 1
        end = line.find('</div>')
        option_content = line[start:end].strip()
        
        # 分离选项字母和内容
        if option_content and option_content[0].isupper():
            option_letter = option_content[0]
            option_text = option_content[1:].strip()
            
            # 创建新的选项行
            new_option = f'<div class="option-item"><input type="radio" name="question{question_num}" value="{option_letter}">{option_letter} {option_text}</div>'
            updated_lines.append(new_option)
        else:
            updated_lines.append(line)
    else:
        updated_lines.append(line)

# 合并回内容
updated_content = '\n'.join(updated_lines)

# 保存文件
with open('/Users/hh101/Desktop/2025HTML/Cursor/0411A-ing/07AceXueyejiance/07Ace_publish_assessment.html', 'w', encoding='utf-8') as f:
    f.write(updated_content)

print("已成功为所有题目添加了单选按钮。")