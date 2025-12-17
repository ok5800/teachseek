#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
将docx文件转换为HTML格式
"""

from docx import Document
from bs4 import BeautifulSoup
import re


def docx_to_html(docx_file_path, html_file_path=None):
    """
    将docx文件转换为HTML格式
    
    Args:
        docx_file_path: str, docx文件路径
        html_file_path: str, 输出HTML文件路径，默认为None，不保存文件
    
    Returns:
        str: HTML格式的文本
    """
    doc = Document(docx_file_path)
    html_content = []
    
    # 添加基本HTML结构
    html_content.append('<!DOCTYPE html>')
    html_content.append('<html lang="zh-CN">')
    html_content.append('<head>')
    html_content.append('    <meta charset="UTF-8">')
    html_content.append('    <meta name="viewport" content="width=device-width, initial-scale=1.0">')
    html_content.append('    <title>培训方案</title>')
    html_content.append('</head>')
    html_content.append('<body>')
    
    for para in doc.paragraphs:
        # 处理标题
        if para.style.name.startswith('Heading'):
            level = int(para.style.name.split(' ')[-1])
            html_content.append(f'<h{level}>{para.text}</h{level}>')
        # 处理列表项
        elif para.text.startswith('• '):
            # 处理项目符号列表
            if not html_content or not html_content[-1].startswith('<ul>'):
                html_content.append('<ul>')
            html_content.append(f'<li>{para.text[2:]}</li>')
        elif para.text.startswith('1. ') or para.text.startswith('2. ') or para.text.startswith('3. '):
            # 处理有序列表
            if not html_content or not html_content[-1].startswith('<ol>'):
                html_content.append('<ol>')
            # 移除数字前缀
            text = re.sub(r'^\d+\.\s*', '', para.text)
            html_content.append(f'<li>{text}</li>')
        else:
            # 处理普通段落
            # 如果当前是列表结束，关闭列表标签
            if html_content and (html_content[-1].startswith('<ul>') or html_content[-1].startswith('<ol>')):
                if html_content[-1].startswith('<ul>'):
                    html_content.append('</ul>')
                else:
                    html_content.append('</ol>')
            html_content.append(f'<p>{para.text}</p>')
    
    # 关闭可能未关闭的列表标签
    if html_content and (html_content[-1].startswith('<ul>') or html_content[-1].startswith('<ol>')):
        if html_content[-1].startswith('<ul>'):
            html_content.append('</ul>')
        else:
            html_content.append('</ol>')
    
    # 处理表格
    for table in doc.tables:
        html_content.append('<table>')
        for row in table.rows:
            html_content.append('<tr>')
            for cell in row.cells:
                html_content.append('<td>')
                for para in cell.paragraphs:
                    if para.text:
                        html_content.append(f'<p>{para.text}</p>')
                html_content.append('</td>')
            html_content.append('</tr>')
        html_content.append('</table>')
    
    # 关闭HTML标签
    html_content.append('</body>')
    html_content.append('</html>')
    
    html = '\n'.join(html_content)
    
    # 美化HTML
    soup = BeautifulSoup(html, 'html.parser')
    pretty_html = soup.prettify()
    
    # 如果提供了输出文件路径，保存HTML文件
    if html_file_path:
        with open(html_file_path, 'w', encoding='utf-8') as f:
            f.write(pretty_html)
    
    return pretty_html


if __name__ == "__main__":
    docx_path = '中小学新教师数字素养能力提升国培计划培训方案.docx'
    html_path = 'training_plan.html'
    docx_to_html(docx_path, html_path)
    print(f'转换完成！HTML文件已保存为 {html_path}')
